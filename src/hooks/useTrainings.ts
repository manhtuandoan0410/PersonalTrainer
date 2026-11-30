import { useCallback, useEffect, useState } from "react";
import type { Customer } from "../customerTypes";

interface Training {
  date: string;
  duration: number;
  activity: string;
  _links: {
    self: { href: string };
    customer: { href: string };
  };
}

export interface TrainingRow extends Training {
  customerName: string;
}

export interface NewTraining {
  date: string;
  duration: number;
  activity: string;
  customer: string;
}

interface Collection<T> {
  _embedded?: Record<string, T[]>;
  _links?: { next?: { href: string } };
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

async function getCollection<T>(url: string, name: string): Promise<T[]> {
  const items: T[] = [];
  let next: string | undefined = url;

  while (next) {
    const page: Collection<T> = await request<Collection<T>>(next);
    items.push(...(page._embedded?.[name] ?? []));
    next = page._links?.next?.href
      ? new URL(page._links.next.href, next).href
      : undefined;
  }

  return items;
}

// apiUrl should be an absolute URL ending in /api.
export function useTrainings(apiUrl: string) {
  const [trainings, setTrainings] = useState<TrainingRow[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [trainingData, customerData] = await Promise.all([
        getCollection<Training>(`${apiUrl}/trainings`, "trainings"),
        getCollection<Customer>(`${apiUrl}/customers`, "customers"),
      ]);

      const rows = await Promise.all(
        trainingData.map(async (training) => {
          const customer = await request<Customer>(
            training._links.customer.href
          );

          return {
            ...training,
            customerName: `${customer.firstname} ${customer.lastname}`,
          };
        })
      );

      setTrainings(rows);
      setCustomers(customerData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load trainings.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      void refresh().catch(() => {
        // The error is already displayed by the hook.
      });
    });
    return () => {
      active = false;
    };
  }, [refresh]);

  const addTraining = async (training: NewTraining) => {
    setError("");
    try {
      await request<unknown>(`${apiUrl}/trainings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(training),
      });
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add training.");
      throw err;
    }
  };

  const deleteTraining = async (url: string) => {
    setError("");
    try {
      await request<unknown>(url, { method: "DELETE" });
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete training.");
      throw err;
    }
  };

  return { trainings, customers, loading, error, addTraining, deleteTraining };
}