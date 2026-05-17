const BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

export async function loginUser(data: {
  email: string;
  password: string;
}) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
}

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
  role: string;
}) {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Registration failed");
  }

  return response.json();
}

export async function getLeads(
  token: string,
  params: {
    search?: string;
    status?: string;
    source?: string;
    sort?: string;
    page?: number;
  }
) {
  const query = new URLSearchParams();

  if (params.search) query.append("search", params.search);
  if (params.status) query.append("status", params.status);
  if (params.source) query.append("source", params.source);
  if (params.sort) query.append("sort", params.sort);
  if (params.page)
    query.append("page", params.page.toString());

  const response = await fetch(
    `${BASE_URL}/leads?${query.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch leads");
  }

  return response.json();
}

export async function createLead(
  token: string,
  data: {
    name: string;
    email: string;
    status: string;
    source: string;
  }
) {
  const response = await fetch(`${BASE_URL}/leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create lead");
  }

  return response.json();
}

export async function getLeadById(
  token: string,
  id: string
) {
  const response = await fetch(
    `${BASE_URL}/leads/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch lead");
  }

  return response.json();
}

export async function updateLead(
  token: string,
  id: string,
  data: {
    name: string;
    email: string;
    status: string;
    source: string;
  }
) {
  const response = await fetch(
    `${BASE_URL}/leads/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update lead");
  }

  return response.json();
}

export async function deleteLead(
  token: string,
  id: string
) {
  const response = await fetch(
    `${BASE_URL}/leads/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete lead");
  }

  return response.json();
}