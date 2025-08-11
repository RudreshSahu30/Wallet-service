export interface IRequest {
  user: IAuthUserPayload;
}

export interface IAuthUserPayload {
  id: string;
  email: string;
  token?: string;
}
