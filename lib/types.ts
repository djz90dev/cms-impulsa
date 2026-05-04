export type Author = {
  id: string;
  name: string;
  slug: string;
  bio: string;
  avatar_url: string;
  created_at: string;
  updated_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  created_at: string;
};

export type Post = {
  id: string;
  title: string;
  description: string;
  slug: string;
  language: 'en' | 'es';
  author_id: string | null;
  main_image_url: string;
  body: string;
  is_fixed: boolean;
  scheduled_at: string | null;
  published: boolean;
  views: number;
  created_at: string;
  updated_at: string;
  authors?: Author;
  categories?: Category[];
};

export type DictionaryTerm = {
  id: string;
  title: string;
  content: string;
  language: 'en' | 'es';
  equivalent_id: string | null;
  term_date: string;
  created_at: string;
  updated_at: string;
};

export type Tool = {
  id: string;
  name: string;
  description: string;
  file_url: string;
  created_at: string;
  updated_at: string;
};

export type Ebook = {
  id: string;
  name: string;
  description: string;
  cover_url: string;
  file_url: string;
  created_at: string;
  updated_at: string;
};

export type Test = {
  id: string;
  title: string;
  description: string;
  created_at: string;
  updated_at: string;
};

export type TestQuestion = {
  id: string;
  test_id: string;
  question_text: string;
  created_at: string;
  options?: TestOption[];
};

export type TestOption = {
  id: string;
  question_id: string;
  option_text: string;
  is_correct: boolean;
  created_at: string;
};

export type UserRole = {
  id: string;
  user_id: string;
  role: 'admin' | 'editor' | 'viewer';
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  avatar_url: string;
  last_login: string | null;
  is_active: boolean;
  created_at: string;
};
