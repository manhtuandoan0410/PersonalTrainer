import type { TrainingInfo, TrainingResponse } from '../trainingTypes';
import type { CustomerResponse } from '../customerTypes';

const TRAINING_BASE_URL = 'https://customer-rest-service-frontend-personaltrainer.2.rahtiapp.fi/api';

export interface TrainingInput {
  date: string;
  duration: number;
  activity: string;
  customer: string;
}

// Plain list of trainings; has no id or customer name (only links)
export const getAllTrainings = async() => {
    const response = await fetch(`${TRAINING_BASE_URL}/trainings`);
    
    if(!response.ok) {
        throw new Error('Failed to fetch trainings');
    }
    
    return response.json();
}

// Teacher endpoint: trainings with id and customer info already embedded
export const getTrainings = async(): Promise<TrainingInfo[]> => {
    const response = await fetch(`${TRAINING_BASE_URL}/gettrainings`);

    if(!response.ok) {
        throw new Error('Failed to fetch trainings');
    }
    
    return response.json();
};

// Standard REST flow: load /trainings, then follow each _links.customer link
export const getTrainingsWithCustomers = async (): Promise<TrainingInfo[]> => {
    const data: TrainingResponse = await getAllTrainings();
    const trainings = data._embedded?.trainings ?? [];

    // Many trainings share a customer, so request each customer link once
    const customerRequests = new Map<string, Promise<TrainingInfo["customer"]>>();
    const fetchCustomer = (url: string) => {
        if (!customerRequests.has(url)) {
            customerRequests.set(
                url,
                fetch(url).then((response) => {
                    if (!response.ok) throw new Error('Failed to fetch customer');
                    return response.json();
                })
            );
        }
        return customerRequests.get(url)!;
    };

    // The training id is the last segment of its self link
    return Promise.all(
        trainings.map(async (training) => ({
            id: Number(training._links.self.href.split('/').pop()),
            date: training.date,
            duration: training.duration,
            activity: training.activity,
            customer: await fetchCustomer(training._links.customer.href),
        }))
    );
};

// Customers are used to fill the customer dropdown in the training dialog
export const getTrainingCustomers = async () => {
  const response = await fetch(`${TRAINING_BASE_URL}/customers`);
  if (!response.ok) throw new Error("Failed to fetch customers");

  const data: CustomerResponse = await response.json();
  return data._embedded?.customers ?? [];
};

// POST a training; `customer` must be the customer's self link URL
export const addTraining = async (training: TrainingInput) => {
  const response = await fetch(`${TRAINING_BASE_URL}/trainings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(training),
  });

  if (!response.ok) throw new Error("Failed to add training");
};

export const updateTraining = async (
  id: number,
  training: Omit<TrainingInput, "customer">
) => {
  const response = await fetch(`${TRAINING_BASE_URL}/trainings/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(training),
  });

  if (!response.ok) throw new Error("Failed to update training");
};

export const deleteTraining = async (id: number) => {
    const response = await fetch(`${TRAINING_BASE_URL}/trainings/${id}`, {
        method: 'DELETE',
        });

        if(!response.ok) {
            throw new Error('Failed to delete this training');
        }
};