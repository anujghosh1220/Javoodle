-- ============================================================================
-- Javoodle · 0011_multitech_support.sql
-- Multi-technology learning platform support
-- Adds: technologies, student profiles, learning tracks, modules, lessons
-- ============================================================================
-- This migration is additive and preserves all existing Java-specific data
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Technologies catalogue
-- ---------------------------------------------------------------------------

create table public.technologies (
  id              text primary key,
  display_name    text not null,
  short_name      text not null,
  description     text not null,
  category        text not null check (category in ('web','programming','database','devtools','advanced')),
  icon            text not null,
  color           text not null,
  runtime_type    text not null check (runtime_type in ('browser','node','python','java','cpp','php','sql','nosql','git','linux','matlab','visualization','simulator')),
  has_coding      boolean not null default false,
  has_database    boolean not null default false,
  has_projects    boolean not null default false,
  default_xp_lesson int not null default 15,
  default_xp_practice int not null default 10,
  default_xp_project int not null default 50,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create trigger technologies_set_updated_at
  before update on public.technologies
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Student profiles (extends existing students table)
-- ---------------------------------------------------------------------------

create table public.student_profiles (
  id                  uuid primary key default gen_random_uuid(),
  student_id          uuid not null unique references public.students(id) on delete cascade,
  primary_technology_id text not null references public.technologies(id),
  experience_level    text not null check (experience_level in ('complete_beginner','beginner','intermediate','advanced')),
  learning_objective  text not null check (learning_objective in ('academic_learning','career_preparation','interview_preparation','project_development','personal_interest')),
  onboarding_completed boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create trigger student_profiles_set_updated_at
  before update on public.student_profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Learning tracks (student enrollment in technologies)
-- ---------------------------------------------------------------------------

create table public.learning_tracks (
  id                  uuid primary key default gen_random_uuid(),
  student_id          uuid not null references public.students(id) on delete cascade,
  technology_id       text not null references public.technologies(id),
  is_primary          boolean not null default false,
  current_level       int not null default 1,
  total_xp            int not null default 0,
  lessons_completed   int not null default 0,
  practice_completed  int not null default 0,
  projects_completed  int not null default 0,
  last_activity_at    timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  unique (student_id, technology_id)
);

create trigger learning_tracks_set_updated_at
  before update on public.learning_tracks
  for each row execute function public.set_updated_at();

create index learning_tracks_student_idx on public.learning_tracks(student_id);
create index learning_tracks_technology_idx on public.learning_tracks(technology_id);

-- ---------------------------------------------------------------------------
-- Learning modules (per technology)
-- ---------------------------------------------------------------------------

create table public.learning_modules (
  id                  uuid primary key default gen_random_uuid(),
  technology_id       text not null references public.technologies(id) on delete cascade,
  name                text not null,
  description         text,
  order_index         int not null default 0,
  difficulty_level    int not null default 1 check (difficulty_level between 1 and 5),
  xp_reward           int not null default 50,
  published           boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create trigger learning_modules_set_updated_at
  before update on public.learning_modules
  for each row execute function public.set_updated_at();

create index learning_modules_technology_idx on public.learning_modules(technology_id, order_index);

-- ---------------------------------------------------------------------------
-- Lessons (per module, per technology)
-- ---------------------------------------------------------------------------

-- Note: Existing lessons table is preserved for Java compatibility
-- This new table adds technology_id and module_id for multi-tech support
create table public.technology_lessons (
  id                  uuid primary key default gen_random_uuid(),
  technology_id       text not null references public.technologies(id) on delete cascade,
  module_id           uuid references public.learning_modules(id) on delete set null,
  title               text not null,
  description         text,
  blocks              jsonb not null default '[]'::jsonb,
  order_index         int not null default 0,
  difficulty_level    int not null default 1 check (difficulty_level between 1 and 5),
  xp_reward           int not null default 15,
  published           boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create trigger technology_lessons_set_updated_at
  before update on public.technology_lessons
  for each row execute function public.set_updated_at();

create index technology_lessons_module_idx on public.technology_lessons(module_id, order_index);
create index technology_lessons_technology_idx on public.technology_lessons(technology_id);

-- ---------------------------------------------------------------------------
-- Lesson progress (per technology lesson)
-- ---------------------------------------------------------------------------

create table public.lesson_progress (
  id                  uuid primary key default gen_random_uuid(),
  student_id          uuid not null references public.students(id) on delete cascade,
  technology_id       text not null references public.technologies(id) on delete cascade,
  lesson_id           uuid not null references public.technology_lessons(id) on delete cascade,
  completed_at        timestamptz not null default now(),
  xp_awarded          int not null default 0,
  unique (student_id, lesson_id)
);

create index lesson_progress_student_idx on public.lesson_progress(student_id);
create index lesson_progress_technology_idx on public.lesson_progress(technology_id);

-- ---------------------------------------------------------------------------
-- Practice questions (per technology)
-- ---------------------------------------------------------------------------

create table public.practice_questions (
  id                  uuid primary key default gen_random_uuid(),
  technology_id       text not null references public.technologies(id) on delete cascade,
  type                text not null check (type in ('mcq','fib','truefalse','output','error','theory','coding')),
  text                text not null,
  marks               numeric(5,1) not null check (marks > 0),
  difficulty          smallint not null default 1 check (difficulty between 1 and 5),
  status              text not null default 'draft' check (status in ('draft','pending','approved','rejected')),
  correct_answer_text text,
  explanation         text,
  xp_reward           int not null default 10,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create trigger practice_questions_set_updated_at
  before update on public.practice_questions
  for each row execute function public.set_updated_at();

create index practice_questions_technology_idx on public.practice_questions(technology_id, status);
create index practice_questions_type_idx on public.practice_questions(type);

-- Practice question options (for MCQ)
create table public.practice_question_options (
  id                  uuid primary key default gen_random_uuid(),
  question_id         uuid not null references public.practice_questions(id) on delete cascade,
  label               text not null,
  text                text not null,
  is_correct          boolean not null default false,
  order_index         int not null default 0
);

create index practice_question_options_question_idx on public.practice_question_options(question_id);

-- ---------------------------------------------------------------------------
-- Projects (per technology)
-- ---------------------------------------------------------------------------

create table public.projects (
  id                  uuid primary key default gen_random_uuid(),
  technology_id       text not null references public.technologies(id) on delete cascade,
  title               text not null,
  description         text not null,
  requirements        text,
  learning_objectives text[],
  instructions        text,
  starter_resources   jsonb not null default '{}'::jsonb,
  evaluation_criteria jsonb not null default '{}'::jsonb,
  difficulty_level    int not null default 1 check (difficulty_level between 1 and 5),
  xp_reward           int not null default 50,
  published           boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

create index projects_technology_idx on public.projects(technology_id, published);

-- ---------------------------------------------------------------------------
-- Project progress
-- ---------------------------------------------------------------------------

create table public.project_progress (
  id                  uuid primary key default gen_random_uuid(),
  student_id          uuid not null references public.students(id) on delete cascade,
  project_id          uuid not null references public.projects(id) on delete cascade,
  status              text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  started_at          timestamptz,
  completed_at        timestamptz,
  xp_awarded          int not null default 0,
  unique (student_id, project_id)
);

create index project_progress_student_idx on public.project_progress(student_id);

-- ---------------------------------------------------------------------------
-- Technology-specific XP events (extends existing xp_events)
-- ---------------------------------------------------------------------------

create table public.technology_xp_events (
  id                  uuid primary key default gen_random_uuid(),
  student_id          uuid not null references public.students(id) on delete cascade,
  technology_id       text not null references public.technologies(id) on delete cascade,
  amount              int not null,
  reason              text not null,
  ref_id              uuid,
  created_at          timestamptz not null default now()
);

create index technology_xp_events_student_idx on public.technology_xp_events(student_id);
create index technology_xp_events_technology_idx on public.technology_xp_events(technology_id);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.technologies enable row level security;
alter table public.student_profiles enable row level security;
alter table public.learning_tracks enable row level security;
alter table public.learning_modules enable row level security;
alter table public.technology_lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.practice_questions enable row level security;
alter table public.practice_question_options enable row level security;
alter table public.projects enable row level security;
alter table public.project_progress enable row level security;
alter table public.technology_xp_events enable row level security;

-- ---------------------------------------------------------------------------
-- RLS Policies
-- ---------------------------------------------------------------------------

-- Technologies: public read, admin write
create policy technologies_read on public.technologies
  for select to anon, authenticated using (true);
create policy technologies_admin_write on public.technologies
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Student profiles: student read own, admin read all, student write own
create policy student_profiles_student_read on public.student_profiles
  for select to authenticated using (
    student_id in (
      select id from public.students
      where id in (
        select student_id from public.student_sessions
        where token_hash = (
          select encode(sha256((select current_setting('request.headers')::json->>'cookie' regexp 'javoodle_session=([^;]+)')[1]), 'hex')
        )
      )
    )
  );
create policy student_profiles_admin_all on public.student_profiles
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Learning tracks: student read own, admin read all, student write own via service role
create policy learning_tracks_student_read on public.learning_tracks
  for select to authenticated using (
    student_id in (
      select id from public.students
      where id in (
        select student_id from public.student_sessions
        where token_hash = (
          select encode(sha256((select current_setting('request.headers')::json->>'cookie' regexp 'javoodle_session=([^;]+)')[1]), 'hex')
        )
      )
    )
  );
create policy learning_tracks_admin_all on public.learning_tracks
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Learning modules: public read published, admin all
create policy learning_modules_read on public.learning_modules
  for select to anon, authenticated using (published = true);
create policy learning_modules_admin_all on public.learning_modules
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Technology lessons: public read published, admin all
create policy technology_lessons_read on public.technology_lessons
  for select to anon, authenticated using (published = true);
create policy technology_lessons_admin_all on public.technology_lessons
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Lesson progress: student read own, admin read all, writes via service role
create policy lesson_progress_student_read on public.lesson_progress
  for select to authenticated using (
    student_id in (
      select id from public.students
      where id in (
        select student_id from public.student_sessions
        where token_hash = (
          select encode(sha256((select current_setting('request.headers')::json->>'cookie' regexp 'javoodle_session=([^;]+)')[1]), 'hex')
        )
      )
    )
  );
create policy lesson_progress_admin_all on public.lesson_progress
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Practice questions: public read approved, admin all
create policy practice_questions_read on public.practice_questions
  for select to anon, authenticated using (status = 'approved');
create policy practice_questions_admin_all on public.practice_questions
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Practice question options: public read for approved questions, admin all
create policy practice_question_options_read on public.practice_question_options
  for select to anon, authenticated using (
    exists (select 1 from public.practice_questions q
            where q.id = question_id and q.status = 'approved')
  );
create policy practice_question_options_admin_all on public.practice_question_options
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Projects: public read published, admin all
create policy projects_read on public.projects
  for select to anon, authenticated using (published = true);
create policy projects_admin_all on public.projects
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Project progress: student read own, admin read all, writes via service role
create policy project_progress_student_read on public.project_progress
  for select to authenticated using (
    student_id in (
      select id from public.students
      where id in (
        select student_id from public.student_sessions
        where token_hash = (
          select encode(sha256((select current_setting('request.headers')::json->>'cookie' regexp 'javoodle_session=([^;]+)')[1]), 'hex')
        )
      )
    )
  );
create policy project_progress_admin_all on public.project_progress
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Technology XP events: student read own, admin read all, writes via service role
create policy technology_xp_events_student_read on public.technology_xp_events
  for select to authenticated using (
    student_id in (
      select id from public.students
      where id in (
        select student_id from public.student_sessions
        where token_hash = (
          select encode(sha256((select current_setting('request.headers')::json->>'cookie' regexp 'javoodle_session=([^;]+)')[1]), 'hex')
        )
      )
    )
  );
create policy technology_xp_events_admin_all on public.technology_xp_events
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Seed technologies
-- ---------------------------------------------------------------------------

insert into public.technologies (id, display_name, short_name, description, category, icon, color, runtime_type, has_coding, has_database, has_projects, default_xp_lesson, default_xp_practice, default_xp_project) values
('html', 'HTML', 'HTML', 'The standard markup language for creating web pages and web applications.', 'web', '🌐', '#E34F26', 'browser', true, false, true, 15, 10, 50),
('css', 'CSS', 'CSS', 'Cascading Style Sheets for styling and layout of web pages.', 'web', '🎨', '#1572B6', 'browser', true, false, true, 15, 10, 50),
('javascript', 'JavaScript', 'JS', 'The programming language of the web, enabling interactive and dynamic content.', 'web', '⚡', '#F7DF1E', 'node', true, false, true, 20, 15, 75),
('typescript', 'TypeScript', 'TS', 'A strongly typed superset of JavaScript that compiles to plain JavaScript.', 'web', '📘', '#3178C6', 'node', true, false, true, 25, 20, 100),
('python', 'Python', 'Python', 'A versatile, high-level programming language known for readability and simplicity.', 'programming', '🐍', '#3776AB', 'python', true, false, true, 20, 15, 75),
('java', 'Java', 'Java', 'A robust, object-oriented programming language used in enterprise applications.', 'programming', '☕', '#007396', 'java', true, false, true, 20, 15, 75),
('c', 'C', 'C', 'A powerful, low-level programming language for system programming.', 'programming', '⚙️', '#A8B9CC', 'cpp', true, false, true, 25, 20, 100),
('cpp', 'C++', 'C++', 'An extension of C with object-oriented features and modern enhancements.', 'programming', '🔧', '#00599C', 'cpp', true, false, true, 25, 20, 100),
('php', 'PHP', 'PHP', 'A server-side scripting language designed for web development.', 'programming', '🐘', '#777BB4', 'php', true, false, true, 20, 15, 75),
('sql', 'SQL', 'SQL', 'Standard Query Language for managing and manipulating relational databases.', 'database', '🗃️', '#336791', 'sql', true, true, true, 20, 15, 75),
('mysql', 'MySQL', 'MySQL', 'A popular open-source relational database management system.', 'database', '🐬', '#4479A1', 'sql', true, true, true, 20, 15, 75),
('mongodb', 'MongoDB', 'MongoDB', 'A NoSQL document database for modern applications.', 'database', '🍃', '#47A248', 'nosql', true, true, true, 25, 20, 100),
('postgresql', 'PostgreSQL', 'PostgreSQL', 'An advanced, open-source relational database with enterprise features.', 'database', '🐘', '#336791', 'sql', true, true, true, 25, 20, 100),
('sqlite', 'SQLite', 'SQLite', 'A lightweight, embedded SQL database engine.', 'database', '📦', '#003B57', 'sql', true, true, true, 15, 10, 50),
('git', 'Git & GitHub', 'Git', 'Version control system and collaborative development platform.', 'devtools', '🔀', '#F05032', 'git', false, false, true, 15, 10, 50),
('linux', 'Linux Fundamentals', 'Linux', 'Essential Linux command-line skills for developers and system administrators.', 'devtools', '🐧', '#FCC624', 'linux', false, false, true, 15, 10, 50),
('matlab', 'MATLAB', 'MATLAB', 'A programming environment for numerical computation and visualization.', 'advanced', '📊', '#E77E23', 'matlab', true, false, true, 25, 20, 100),
('dsa', 'Data Structures & Algorithms', 'DSA', 'Fundamental data structures and algorithmic problem-solving techniques.', 'advanced', '🧩', '#5C4D7D', 'visualization', true, false, true, 30, 25, 150),
('cybersecurity', 'Cybersecurity Fundamentals', 'Security', 'Essential concepts in defensive security and secure coding practices.', 'advanced', '🔒', '#1E88E5', 'simulator', false, false, true, 25, 20, 100);
