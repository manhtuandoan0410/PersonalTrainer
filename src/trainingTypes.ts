export interface Link {
  href: string;
}

export interface TrainingLinks {
  self: Link;
  training: Link;
  customer: Link;
}

export interface Training {
  date: string;
  duration: number;
  activity: string;
  _links: TrainingLinks;
}

export interface TrainingInfo {
  id: number;
  date: string;
  duration: number;
  activity: string;
  customer: {
    firstname: string;
    lastname: string;
  };
}

export interface TrainingResponse {
  _embedded: {
    trainings: Training[];
  };
}