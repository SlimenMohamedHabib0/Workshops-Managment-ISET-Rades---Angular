import { IInscription } from '../../public/ipublic';

export interface ISession {
  id: number;
  formationId: number;
  startDate: string;
  endDate: string;
  description: string;
  formateurIds: number[];
  candidates: IInscription[];
}
