import type { Author, Category, Post, DictionaryTerm, Tool, Ebook, Test, TestQuestion, TestOption, UserRole } from './types';

// ── Authors ──
export const demoAuthors: Author[] = [
  { id: 'a1', name: 'Carlos Mendoza', slug: 'carlos-mendoza', bio: 'Executive coach and leadership expert with 15+ years of experience transforming teams across Fortune 500 companies.', avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-04-28T10:00:00Z' },
  { id: 'a2', name: 'Maria Gonzalez', slug: 'maria-gonzalez', bio: 'Organizational psychologist specializing in team dynamics and communication strategies.', avatar_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150', created_at: '2026-01-20T09:00:00Z', updated_at: '2026-04-25T14:00:00Z' },
  { id: 'a3', name: 'David Chen', slug: 'david-chen', bio: 'Former tech executive turned leadership consultant. Passionate about building high-performing teams.', avatar_url: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150', created_at: '2026-02-01T10:00:00Z', updated_at: '2026-04-20T11:00:00Z' },
  { id: 'a4', name: 'Ana Rodriguez', slug: 'ana-rodriguez', bio: 'Bestselling author and keynote speaker on emotional intelligence and empathetic leadership.', avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150', created_at: '2026-02-10T08:00:00Z', updated_at: '2026-04-18T16:00:00Z' },
  { id: 'a5', name: 'Thomas Wright', slug: 'thomas-wright', bio: 'Strategic advisor helping startups scale their leadership culture from 10 to 1000 employees.', avatar_url: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150', created_at: '2026-03-01T12:00:00Z', updated_at: '2026-04-15T09:00:00Z' },
];

// ── Categories ──
export const demoCategories: Category[] = [
  { id: 'c1', name: 'Leadership', slug: 'leadership', description: 'Articles about leadership skills and strategies', created_at: '2026-01-15T08:00:00Z' },
  { id: 'c2', name: 'Communication', slug: 'communication', description: 'Effective communication in the workplace', created_at: '2026-01-15T08:00:00Z' },
  { id: 'c3', name: 'Team Building', slug: 'team-building', description: 'Building and managing high-performing teams', created_at: '2026-01-20T09:00:00Z' },
  { id: 'c4', name: 'Emotional Intelligence', slug: 'emotional-intelligence', description: 'EQ and empathy in leadership', created_at: '2026-02-01T10:00:00Z' },
  { id: 'c5', name: 'Productivity', slug: 'productivity', description: 'Time management and productivity tips', created_at: '2026-02-10T08:00:00Z' },
  { id: 'c6', name: 'Delegation', slug: 'delegation', description: 'Effective delegation strategies', created_at: '2026-03-01T12:00:00Z' },
  { id: 'c7', name: 'Coaching', slug: 'coaching', description: 'Executive coaching methodologies', created_at: '2026-03-15T10:00:00Z' },
  { id: 'c8', name: 'Decision Making', slug: 'decision-making', description: 'Frameworks for better decisions', created_at: '2026-04-01T08:00:00Z' },
];

// ── Posts ──
export const demoPosts: (Post & { authors?: Author })[] = [
  { id: 'p1', title: '5 Leadership Lessons Every Manager Needs', description: 'Discover the core principles that separate good managers from great leaders.', slug: '5-leadership-lessons-every-manager-needs', language: 'en', author_id: 'a1', main_image_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# 5 Leadership Lessons\n\nGreat leaders share common traits...', is_fixed: true, scheduled_at: null, published: true, views: 3420, created_at: '2026-04-30T10:00:00Z', updated_at: '2026-04-30T10:00:00Z', authors: demoAuthors[0] },
  { id: 'p2', title: 'How to Build Trust in Your Team', description: 'Trust is the foundation of every high-performing team. Learn how to cultivate it.', slug: 'how-to-build-trust-in-your-team', language: 'en', author_id: 'a2', main_image_url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# Building Trust\n\nTrust doesn\'t happen overnight...', is_fixed: false, scheduled_at: null, published: true, views: 2180, created_at: '2026-04-29T14:00:00Z', updated_at: '2026-04-29T14:00:00Z', authors: demoAuthors[1] },
  { id: 'p3', title: 'The Art of Active Listening', description: 'Master the most underrated leadership skill: truly listening to your team.', slug: 'the-art-of-active-listening', language: 'en', author_id: 'a4', main_image_url: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# Active Listening\n\nMost leaders think they listen...', is_fixed: false, scheduled_at: null, published: true, views: 1890, created_at: '2026-04-27T09:00:00Z', updated_at: '2026-04-27T09:00:00Z', authors: demoAuthors[3] },
  { id: 'p4', title: 'Delegation: The Complete Guide', description: 'Stop micromanaging and start delegating effectively with this step-by-step framework.', slug: 'delegation-complete-guide', language: 'en', author_id: 'a3', main_image_url: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# Delegation Guide\n\nDelegation is not about dumping work...', is_fixed: false, scheduled_at: '2026-05-10T09:00:00Z', published: false, views: 0, created_at: '2026-04-26T11:00:00Z', updated_at: '2026-04-26T11:00:00Z', authors: demoAuthors[2] },
  { id: 'p5', title: 'Emotional Intelligence for Leaders', description: 'Why EQ matters more than IQ in leadership positions.', slug: 'emotional-intelligence-for-leaders', language: 'en', author_id: 'a4', main_image_url: 'https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# Emotional Intelligence\n\nEQ is the differentiator...', is_fixed: false, scheduled_at: null, published: true, views: 1560, created_at: '2026-04-25T08:00:00Z', updated_at: '2026-04-25T08:00:00Z', authors: demoAuthors[3] },
  { id: 'p6', title: '5 Lecciones de Liderazgo', description: 'Descubre los principios fundamentales que separan a los buenos gerentes de los grandes líderes.', slug: '5-lecciones-liderazgo', language: 'es', author_id: 'a1', main_image_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# 5 Lecciones de Liderazgo\n\nLos grandes líderes comparten...', is_fixed: true, scheduled_at: null, published: true, views: 890, created_at: '2026-04-28T10:00:00Z', updated_at: '2026-04-28T10:00:00Z', authors: demoAuthors[0] },
  { id: 'p7', title: 'Cómo Construir Confianza en tu Equipo', description: 'La confianza es la base de todo equipo de alto rendimiento.', slug: 'como-construir-confianza-equipo', language: 'es', author_id: 'a2', main_image_url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# Construyendo Confianza\n\nLa confianza no sucede de la noche a la mañana...', is_fixed: false, scheduled_at: null, published: true, views: 620, created_at: '2026-04-24T14:00:00Z', updated_at: '2026-04-24T14:00:00Z', authors: demoAuthors[1] },
  { id: 'p8', title: 'Productivity Hacks for Busy Leaders', description: 'Time management strategies specifically designed for leaders with packed schedules.', slug: 'productivity-hacks-busy-leaders', language: 'en', author_id: 'a5', main_image_url: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# Productivity Hacks\n\nAs a leader, your time is your most valuable asset...', is_fixed: false, scheduled_at: '2026-05-15T10:00:00Z', published: false, views: 0, created_at: '2026-04-23T16:00:00Z', updated_at: '2026-04-23T16:00:00Z', authors: demoAuthors[4] },
  { id: 'p9', title: 'Decision Making Under Pressure', description: 'Frameworks for making better decisions when the stakes are high.', slug: 'decision-making-under-pressure', language: 'en', author_id: 'a3', main_image_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# Decision Making\n\nPressure changes everything...', is_fixed: false, scheduled_at: null, published: true, views: 1240, created_at: '2026-04-22T09:00:00Z', updated_at: '2026-04-22T09:00:00Z', authors: demoAuthors[2] },
  { id: 'p10', title: 'El Arte de la Escucha Activa', description: 'Domina la habilidad de liderazgo más subestimada: escuchar verdaderamente a tu equipo.', slug: 'arte-escucha-activa', language: 'es', author_id: 'a4', main_image_url: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800', body: '# Escucha Activa\n\nLa mayoría de los líderes creen que escuchan...', is_fixed: false, scheduled_at: null, published: false, views: 0, created_at: '2026-04-21T11:00:00Z', updated_at: '2026-04-21T11:00:00Z', authors: demoAuthors[3] },
];

// ── Dictionary Terms ──
export const demoDictionaryTerms: DictionaryTerm[] = [
  { id: 'd1', title: 'Empathy', content: 'The ability to understand and share the feelings of another person. In leadership, empathy allows managers to connect with their team members on a deeper level, fostering trust and psychological safety.', language: 'en', equivalent_id: 'd2', term_date: '2026-04-28', created_at: '2026-04-28T10:00:00Z', updated_at: '2026-04-28T10:00:00Z' },
  { id: 'd2', title: 'Empatía', content: 'La capacidad de entender y compartir los sentimientos de otra persona. En el liderazgo, la empatía permite a los gerentes conectar con los miembros de su equipo a un nivel más profundo.', language: 'es', equivalent_id: 'd1', term_date: '2026-04-28', created_at: '2026-04-28T10:00:00Z', updated_at: '2026-04-28T10:00:00Z' },
  { id: 'd3', title: 'Delegation', content: 'The assignment of responsibility or authority to another person to carry out specific activities. Effective delegation is a critical skill for leaders who want to scale their impact.', language: 'en', equivalent_id: 'd4', term_date: '2026-04-25', created_at: '2026-04-25T09:00:00Z', updated_at: '2026-04-25T09:00:00Z' },
  { id: 'd4', title: 'Delegación', content: 'La asignación de responsabilidad o autoridad a otra persona para llevar a cabo actividades específicas. La delegación efectiva es una habilidad crítica para los líderes.', language: 'es', equivalent_id: 'd3', term_date: '2026-04-25', created_at: '2026-04-25T09:00:00Z', updated_at: '2026-04-25T09:00:00Z' },
  { id: 'd5', title: 'Active Listening', content: 'A communication technique that requires the listener to fully concentrate, understand, respond, and remember what is being said. Goes beyond simply hearing words.', language: 'en', equivalent_id: 'd6', term_date: '2026-04-22', created_at: '2026-04-22T14:00:00Z', updated_at: '2026-04-22T14:00:00Z' },
  { id: 'd6', title: 'Escucha Activa', content: 'Una técnica de comunicación que requiere que el oyente concentre plenamente, entienda, responda y recuerde lo que se está diciendo.', language: 'es', equivalent_id: 'd5', term_date: '2026-04-22', created_at: '2026-04-22T14:00:00Z', updated_at: '2026-04-22T14:00:00Z' },
  { id: 'd7', title: 'Psychological Safety', content: 'A shared belief that the team is safe for interpersonal risk-taking. Coined by Amy Edmondson, it is the #1 predictor of team effectiveness according to Google\'s Project Aristotle.', language: 'en', equivalent_id: null, term_date: '2026-04-20', created_at: '2026-04-20T08:00:00Z', updated_at: '2026-04-20T08:00:00Z' },
  { id: 'd8', title: 'Servant Leadership', content: 'A leadership philosophy where the main goal of the leader is to serve. Coined by Robert K. Greenleaf, it emphasizes the leader\'s responsibility to the team rather than power over them.', language: 'en', equivalent_id: null, term_date: '2026-04-18', created_at: '2026-04-18T11:00:00Z', updated_at: '2026-04-18T11:00:00Z' },
];

// ── Tools ──
export const demoTools: Tool[] = [
  { id: 't1', name: 'Communication Toolkit', description: 'A complete set of templates and frameworks for improving team communication. Includes meeting agendas, feedback templates, and 1-on-1 guides.', file_url: 'https://storage.example.com/tools/communication-toolkit.pdf', created_at: '2026-04-20T10:00:00Z', updated_at: '2026-04-28T14:00:00Z' },
  { id: 't2', name: 'Leadership Assessment Worksheet', description: 'Self-assessment tool to identify your leadership strengths and areas for growth. Based on the 5 Pillars of Leadership framework.', file_url: 'https://storage.example.com/tools/leadership-assessment.pdf', created_at: '2026-04-15T08:00:00Z', updated_at: '2026-04-25T09:00:00Z' },
  { id: 't3', name: 'Team Charter Template', description: 'Define your team\'s purpose, values, and working agreements with this collaborative template.', file_url: 'https://storage.example.com/tools/team-charter.pdf', created_at: '2026-04-10T12:00:00Z', updated_at: '2026-04-22T16:00:00Z' },
  { id: 't4', name: 'Delegation Decision Matrix', description: 'A practical tool to decide what to delegate, to whom, and when. Includes the Eisenhower Matrix adapted for leaders.', file_url: 'https://storage.example.com/tools/delegation-matrix.pdf', created_at: '2026-04-05T09:00:00Z', updated_at: '2026-04-18T11:00:00Z' },
];

// ── Ebooks ──
export const demoEbooks: Ebook[] = [
  { id: 'e1', name: 'The Leadership Playbook', description: 'A comprehensive guide to developing your leadership style, building trust, and creating high-performing teams. 120 pages of actionable insights.', cover_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400', file_url: 'https://storage.example.com/ebooks/leadership-playbook.pdf', created_at: '2026-04-25T10:00:00Z', updated_at: '2026-04-30T08:00:00Z' },
  { id: 'e2', name: 'Communication Mastery', description: 'Master the art of communication in the workplace. From difficult conversations to inspiring presentations.', cover_url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400', file_url: 'https://storage.example.com/ebooks/communication-mastery.pdf', created_at: '2026-04-18T14:00:00Z', updated_at: '2026-04-28T10:00:00Z' },
  { id: 'e3', name: 'Emotional Intelligence at Work', description: 'Develop your EQ and transform your leadership. Includes self-assessment tools and practical exercises.', cover_url: 'https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=400', file_url: 'https://storage.example.com/ebooks/eq-at-work.pdf', created_at: '2026-04-10T08:00:00Z', updated_at: '2026-04-25T16:00:00Z' },
];

// ── Tests ──
export const demoTests: Test[] = [
  { id: 'test1', title: 'Leadership Style Assessment', description: 'Discover your leadership style and learn how to leverage your natural strengths.', created_at: '2026-04-15T10:00:00Z', updated_at: '2026-04-28T14:00:00Z' },
  { id: 'test2', title: 'Communication Skills Test', description: 'Evaluate your communication effectiveness and identify areas for improvement.', created_at: '2026-04-10T08:00:00Z', updated_at: '2026-04-25T09:00:00Z' },
  { id: 'test3', title: 'Personality Assessment', description: 'Understand your personality traits and how they influence your leadership approach.', created_at: '2026-04-05T12:00:00Z', updated_at: '2026-04-22T16:00:00Z' },
];

export const demoTestQuestions: (TestQuestion & { options: TestOption[] })[] = [
  // Test 1 questions
  { id: 'q1', test_id: 'test1', question_text: 'When faced with a team conflict, you typically:', created_at: '2026-04-15T10:00:00Z', options: [
    { id: 'o1', question_id: 'q1', option_text: 'Address it directly and facilitate a conversation', is_correct: true, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o2', question_id: 'q1', option_text: 'Wait for it to resolve on its own', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o3', question_id: 'q1', option_text: 'Ask HR to handle it', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o4', question_id: 'q1', option_text: 'Take sides based on who is right', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
  ]},
  { id: 'q2', test_id: 'test1', question_text: 'Your preferred way to motivate your team is:', created_at: '2026-04-15T10:00:00Z', options: [
    { id: 'o5', question_id: 'q2', option_text: 'Setting clear goals and celebrating achievements', is_correct: true, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o6', question_id: 'q2', option_text: 'Offering financial bonuses', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o7', question_id: 'q2', option_text: 'Giving them autonomy and minimal oversight', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o8', question_id: 'q2', option_text: 'Creating competition between team members', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
  ]},
  { id: 'q3', test_id: 'test1', question_text: 'When making important decisions, you:', created_at: '2026-04-15T10:00:00Z', options: [
    { id: 'o9', question_id: 'q3', option_text: 'Gather input from the team before deciding', is_correct: true, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o10', question_id: 'q3', option_text: 'Make the decision alone to save time', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o11', question_id: 'q3', option_text: 'Delegate the decision entirely', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
    { id: 'o12', question_id: 'q3', option_text: 'Avoid making decisions until absolutely necessary', is_correct: false, created_at: '2026-04-15T10:00:00Z' },
  ]},
  // Test 2 questions
  { id: 'q4', test_id: 'test2', question_text: 'Active listening means:', created_at: '2026-04-10T08:00:00Z', options: [
    { id: 'o13', question_id: 'q4', option_text: 'Fully focusing on the speaker and reflecting back', is_correct: true, created_at: '2026-04-10T08:00:00Z' },
    { id: 'o14', question_id: 'q4', option_text: 'Hearing what the person says while thinking of your response', is_correct: false, created_at: '2026-04-10T08:00:00Z' },
    { id: 'o15', question_id: 'q4', option_text: 'Nodding and agreeing with everything', is_correct: false, created_at: '2026-04-10T08:00:00Z' },
  ]},
  { id: 'q5', test_id: 'test2', question_text: 'The best way to give constructive feedback is:', created_at: '2026-04-10T08:00:00Z', options: [
    { id: 'o16', question_id: 'q5', option_text: 'Privately, with specific examples and actionable suggestions', is_correct: true, created_at: '2026-04-10T08:00:00Z' },
    { id: 'o17', question_id: 'q5', option_text: 'Publicly so others can learn too', is_correct: false, created_at: '2026-04-10T08:00:00Z' },
    { id: 'o18', question_id: 'q5', option_text: 'Via email to avoid confrontation', is_correct: false, created_at: '2026-04-10T08:00:00Z' },
  ]},
  // Test 3 questions
  { id: 'q6', test_id: 'test3', question_text: 'At a social gathering, you typically:', created_at: '2026-04-05T12:00:00Z', options: [
    { id: 'o19', question_id: 'q6', option_text: 'Talk to many different people', is_correct: true, created_at: '2026-04-05T12:00:00Z' },
    { id: 'o20', question_id: 'q6', option_text: 'Stick with a few people you know well', is_correct: false, created_at: '2026-04-05T12:00:00Z' },
    { id: 'o21', question_id: 'q6', option_text: 'Find a quiet corner to observe', is_correct: false, created_at: '2026-04-05T12:00:00Z' },
  ]},
  { id: 'q7', test_id: 'test3', question_text: 'When under stress, you tend to:', created_at: '2026-04-05T12:00:00Z', options: [
    { id: 'o22', question_id: 'q7', option_text: 'Take action and tackle problems head-on', is_correct: true, created_at: '2026-04-05T12:00:00Z' },
    { id: 'o23', question_id: 'q7', option_text: 'Step back and analyze before acting', is_correct: false, created_at: '2026-04-05T12:00:00Z' },
    { id: 'o24', question_id: 'q7', option_text: 'Seek support from others', is_correct: false, created_at: '2026-04-05T12:00:00Z' },
  ]},
];

// ── Users ──
export const demoUsers: UserRole[] = [
  { id: 'u1', user_id: '00000000-0000-0000-0000-000000000001', role: 'admin', first_name: 'Carlos', last_name: 'Mendoza', email: 'carlos.mendoza@cms-admin.com', phone: '+1 (555) 123-4567', avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-30T08:15:00Z', is_active: true, created_at: '2026-01-15T08:00:00Z' },
  { id: 'u2', user_id: '00000000-0000-0000-0000-000000000002', role: 'admin', first_name: 'Maria', last_name: 'Gonzalez', email: 'maria.gonzalez@cms-admin.com', phone: '+34 622 111 222', avatar_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-29T14:30:00Z', is_active: true, created_at: '2026-01-20T09:00:00Z' },
  { id: 'u3', user_id: '00000000-0000-0000-0000-000000000003', role: 'editor', first_name: 'David', last_name: 'Chen', email: 'david.chen@cms-admin.com', phone: '+1 (555) 234-5678', avatar_url: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-28T10:45:00Z', is_active: true, created_at: '2026-02-01T10:00:00Z' },
  { id: 'u4', user_id: '00000000-0000-0000-0000-000000000004', role: 'editor', first_name: 'Ana', last_name: 'Rodriguez', email: 'ana.rodriguez@cms-admin.com', phone: '+34 633 222 333', avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-25T16:20:00Z', is_active: true, created_at: '2026-02-10T08:00:00Z' },
  { id: 'u5', user_id: '00000000-0000-0000-0000-000000000005', role: 'viewer', first_name: 'Thomas', last_name: 'Wright', email: 'thomas.wright@cms-admin.com', phone: '+44 7700 900123', avatar_url: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-20T09:00:00Z', is_active: true, created_at: '2026-03-01T12:00:00Z' },
  { id: 'u6', user_id: '00000000-0000-0000-0000-000000000006', role: 'viewer', first_name: 'Lucia', last_name: 'Fernandez', email: 'lucia.fernandez@cms-admin.com', phone: '+34 644 333 444', avatar_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-10T11:30:00Z', is_active: false, created_at: '2026-03-15T10:00:00Z' },
  { id: 'u7', user_id: '00000000-0000-0000-0000-000000000007', role: 'admin', first_name: 'Roberto', last_name: 'Silva', email: 'roberto.silva@cms-admin.com', phone: '+1 (555) 345-6789', avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-30T07:00:00Z', is_active: true, created_at: '2026-03-20T08:00:00Z' },
  { id: 'u8', user_id: '00000000-0000-0000-0000-000000000008', role: 'editor', first_name: 'Elena', last_name: 'Vasquez', email: 'elena.vasquez@cms-admin.com', phone: '+34 655 444 555', avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: null, is_active: false, created_at: '2026-04-01T14:00:00Z' },
  { id: 'u9', user_id: '00000000-0000-0000-0000-000000000009', role: 'editor', first_name: 'Sofia', last_name: 'Nakamura', email: 'sofia.nakamura@cms-admin.com', phone: '+1 (555) 321-6540', avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-27T13:20:00Z', is_active: true, created_at: '2026-04-05T10:00:00Z' },
  { id: 'u10', user_id: '00000000-0000-0000-0000-000000000010', role: 'viewer', first_name: 'James', last_name: "O'Brien", email: 'james.obrien@cms-admin.com', phone: '+44 7700 900123', avatar_url: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-22T09:45:00Z', is_active: true, created_at: '2026-04-08T08:00:00Z' },
  { id: 'u11', user_id: '00000000-0000-0000-0000-000000000011', role: 'admin', first_name: 'Patricia', last_name: 'Morales', email: 'patricia.morales@cms-admin.com', phone: '+34 622 111 444', avatar_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-30T06:30:00Z', is_active: true, created_at: '2026-04-10T12:00:00Z' },
  { id: 'u12', user_id: '00000000-0000-0000-0000-000000000012', role: 'editor', first_name: 'Marcus', last_name: 'Johnson', email: 'marcus.johnson@cms-admin.com', phone: '+1 (555) 789-0123', avatar_url: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-26T17:10:00Z', is_active: true, created_at: '2026-04-12T09:00:00Z' },
  { id: 'u13', user_id: '00000000-0000-0000-0000-000000000013', role: 'viewer', first_name: 'Isabel', last_name: 'Torres', email: 'isabel.torres@cms-admin.com', phone: '+34 633 555 777', avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-15T08:00:00Z', is_active: false, created_at: '2026-04-14T14:00:00Z' },
  { id: 'u14', user_id: '00000000-0000-0000-0000-000000000014', role: 'editor', first_name: 'Kevin', last_name: 'Park', email: 'kevin.park@cms-admin.com', phone: '+1 (555) 654-3210', avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-29T11:55:00Z', is_active: true, created_at: '2026-04-16T10:00:00Z' },
  { id: 'u15', user_id: '00000000-0000-0000-0000-000000000015', role: 'admin', first_name: 'Laura', last_name: 'Martinez', email: 'laura.martinez@cms-admin.com', phone: '+34 644 888 999', avatar_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-30T10:00:00Z', is_active: true, created_at: '2026-04-18T08:00:00Z' },
  { id: 'u16', user_id: '00000000-0000-0000-0000-000000000016', role: 'viewer', first_name: 'Daniel', last_name: 'Kim', email: 'daniel.kim@cms-admin.com', phone: '+82 10-1234-5678', avatar_url: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-18T14:30:00Z', is_active: true, created_at: '2026-04-20T12:00:00Z' },
  { id: 'u17', user_id: '00000000-0000-0000-0000-000000000017', role: 'editor', first_name: 'Camila', last_name: 'Reyes', email: 'camila.reyes@cms-admin.com', phone: '+34 655 222 111', avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-24T16:45:00Z', is_active: true, created_at: '2026-04-22T10:00:00Z' },
  { id: 'u18', user_id: '00000000-0000-0000-0000-000000000018', role: 'viewer', first_name: 'Oliver', last_name: 'Smith', email: 'oliver.smith@cms-admin.com', phone: '+44 20 7946 0123', avatar_url: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-12T10:15:00Z', is_active: false, created_at: '2026-04-24T14:00:00Z' },
  { id: 'u19', user_id: '00000000-0000-0000-0000-000000000019', role: 'admin', first_name: 'Andres', last_name: 'Lopez', email: 'andres.lopez@cms-admin.com', phone: '+1 (555) 111-2222', avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-30T09:30:00Z', is_active: true, created_at: '2026-04-26T08:00:00Z' },
  { id: 'u20', user_id: '00000000-0000-0000-0000-000000000020', role: 'editor', first_name: 'Natalie', last_name: 'Brown', email: 'natalie.brown@cms-admin.com', phone: '+1 (555) 333-4444', avatar_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150', last_login: '2026-04-23T12:00:00Z', is_active: true, created_at: '2026-04-28T16:00:00Z' },
];

// ── Post Categories (junction) ──
export const demoPostCategories: { post_id: string; category_id: string }[] = [
  { post_id: 'p1', category_id: 'c1' },
  { post_id: 'p1', category_id: 'c2' },
  { post_id: 'p2', category_id: 'c2' },
  { post_id: 'p2', category_id: 'c3' },
  { post_id: 'p3', category_id: 'c2' },
  { post_id: 'p4', category_id: 'c6' },
  { post_id: 'p5', category_id: 'c4' },
  { post_id: 'p6', category_id: 'c1' },
  { post_id: 'p7', category_id: 'c2' },
  { post_id: 'p8', category_id: 'c5' },
  { post_id: 'p9', category_id: 'c8' },
];
