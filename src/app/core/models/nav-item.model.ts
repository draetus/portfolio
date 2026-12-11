export type NavKey = 'home' | 'experience' | 'projects' | 'skills' | 'contact';

export type NavItem = {
  key: NavKey;
  route: string;
  icon?: string;
};
