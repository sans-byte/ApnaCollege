import { AuthResponse, SheetResponse } from "../types";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

class ApiService {
  private getAuthHeaders() {
    const token = localStorage.getItem("dsa_token");
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async register(username: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    return data;
  }

  async login(username: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    return data;
  }

  async getSheetData(): Promise<SheetResponse> {
    const response = await fetch(`${API_BASE_URL}/sheet`, {
      headers: this.getAuthHeaders(),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sheet data");
    }

    return data;
  }

  async toggleProblemProgress(problemId: string): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/progress/toggle`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ problemId }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update progress");
    }

    return data;
  }
}

export const apiService = new ApiService();
