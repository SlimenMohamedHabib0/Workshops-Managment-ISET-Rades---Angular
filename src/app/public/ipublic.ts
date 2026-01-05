export interface IFormation {
    id: number;
    title: string;
    description: string;
    hours: number;
    level: string;
    tags: string[];
    categories: string[];
    programPdf: string;
  }
  
  export interface ISession {
    id: number;
    formationId: number;
    startDate: string;
    endDate: string;
    description: string;
    formateurIds: number[];
    candidates: IInscription[];
  }
  export interface IInscription {
    nom: string;
    prenom: string;
    email: string;
  }
  
  export interface IFormateurPublic {
    id: number;
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    cin: string;
    photo: string;
    cvPdf: string;
    specialites: string[];
  }
  