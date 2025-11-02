export type UserDTO = {
  id: string;
  email: string;
  name: string | null;
  role: 'admin' | 'user';
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  user: UserDTO;
};

export type RegisterRequest = {
  email: string;
  password: string;
  name?: string;
};

export type RegisterResponse = {
  token: string;
  user: UserDTO;
};




