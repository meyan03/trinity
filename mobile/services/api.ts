import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";

const IP = Constants.expoConfig?.extra?.IP;
const API_URL = `http://${IP}:8000/api`;

interface RegisterData {
  username: string;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  billing_address: string;
}

interface LoginResponse {
  refresh: string;
  access: string;
  id: number;
  email: string;
  username: string;
}

interface RefreshResponse {
  access: string;
}

interface ErrorResponse {
  message: string;
}

export interface UserData {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  billing_address: string;
  password: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  description?: string;
  picture?: string;
  barcode?: string;
}

class ApiService {
  private static instance: ApiService;
  private baseUrl: string = API_URL;

  private constructor() {}

  public static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  // Helper method to retrieve auth headers
  private async getAuthHeaders(): Promise<HeadersInit> {
    const token = await SecureStore.getItemAsync("token");
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    return headers;
  }

  // Advanced fetch wrapper with automatic token refresh
  private async fetchWithAuth(
      url: string,
      options: RequestInit = {}
  ): Promise<Response> {
    try {
      // Add auth headers if not already provided
      if (!options.headers) {
        options.headers = await this.getAuthHeaders();
      }

      // Make the request
      let response = await fetch(url, options);

      // Handle 401 Unauthorized error
      if (response.status === 401) {
        console.log("Unauthorized request, attempting token refresh");

        // Try to refresh the token
        const refreshToken = await SecureStore.getItemAsync("refreshToken");
        if (refreshToken) {
          try {
            const refreshResponse = await this.refreshToken(refreshToken);

            // Store the new token
            await SecureStore.setItemAsync("token", refreshResponse.access);

            // Update Authorization header with new token
            const headers = {
              ...options.headers as HeadersInit,
              Authorization: `Bearer ${refreshResponse.access}`,
            };

            // Retry the original request
            console.log("Token refreshed, retrying original request");
            response = await fetch(url, { ...options, headers });
          } catch (refreshError) {
            console.error("Token refresh failed:", refreshError);
            // Failed to refresh - user needs to re-login
            throw new Error("Session expired. Please log in again.");
          }
        } else {
          throw new Error("No refresh token available. Please log in.");
        }
      }

      return response;
    } catch (error) {
      console.error("Network error:", error);
      throw error;
    }
  }

  // USER METHODS
  async register(data: RegisterData) {
    try {
      const response = await fetch(`${this.baseUrl}/register/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(
            (responseData as ErrorResponse).message || "Une erreur est survenue"
        );
      }

      return responseData;
    } catch (error) {
      throw error;
    }
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData: ErrorResponse = await response.json();
        throw new Error(errorData.message || "Erreur de connexion");
      }

      const data: LoginResponse = await response.json();

      // Store tokens using SecureStore to match useAuth hook
      // We don't store tokens here since useAuth already stores them
      // This prevents duplication and potential inconsistencies

      return data;
    } catch (error) {
      throw error;
    }
  }

  async getUserProfile(userId: string, token: string): Promise<UserData> {
    try {
      const response = await this.fetchWithAuth(
          `${this.baseUrl}/users/${userId}/`
      );

      if (!response.ok) {
        let errorMessage = `Erreur lors de la récupération des informations de l'utilisateur. Status : ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      const data: UserData = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching profile", error);
      throw error;
    }
  }

  async updateUserProfile(
      userId: string,
      userData: Partial<UserData>
  ): Promise<UserData> {
    try {
      const requiredFields = [
        "username",
        "email",
        "first_name",
        "last_name",
        "password",
      ];

      for (const field of requiredFields) {
        if (!userData[field as keyof Partial<UserData>]) {
          throw new Error(`Le champ ${field} est obligatoire`);
        }
      }

      const response = await this.fetchWithAuth(
          `${this.baseUrl}/users/${userId}/`,
          {
            method: "PUT",
            body: JSON.stringify(userData),
          }
      );

      console.log("Update response:", response);

      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      const data: UserData = await response.json();
      return data;
    } catch (error) {
      console.error("Error updating profile", error);
      throw error;
    }
  }

  //TOKEN METHODS
  async refreshToken(refreshToken: string): Promise<RefreshResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/token/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh: refreshToken }),
      });

      if (!response.ok) {
        const errorData: ErrorResponse = await response.json();
        throw new Error(
            errorData.message || "Erreur lors du rafraîchissement du token"
        );
      }

      const data: RefreshResponse = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  }

  // GENERIC METHODS
  async get(url: string, options: any = {}) {
    try {
      const response = await this.fetchWithAuth(`${this.baseUrl}${url}`, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async post(url: string, data: any, options: any = {}) {
    try {
      const headers = await this.getAuthHeaders();
      const response = await this.fetchWithAuth(`${this.baseUrl}${url}`, {
        method: "POST",
        headers: {
          ...headers,
          ...options.headers,
        },
        body: JSON.stringify(data),
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async put(url: string, data: any, options: any = {}) {
    try {
      const response = await this.fetchWithAuth(`${this.baseUrl}${url}`, {
        method: "PUT",
        body: JSON.stringify(data),
        ...options,
      });

      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async delete(url: string, options: any = {}) {
    try {
      const response = await this.fetchWithAuth(`${this.baseUrl}${url}`, {
        method: "DELETE",
        ...options,
      });

      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      return response;
    } catch (error) {
      throw error;
    }
  }

  // PRODUCTS METHODS
  async getProductByBarcode(barcode: string): Promise<any> {
    try {
      const response = await this.fetchWithAuth(
          `${this.baseUrl}/products/${barcode}/`
      );

      if (!response.ok) {
        let errorMessage = `Erreur lors de la récupération du produit. Status : ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching product by barcode:", error);
      throw error;
    }
  }

  async getAllProducts(): Promise<Product[]> {
    try {
      const response = await this.fetchWithAuth(`${this.baseUrl}/products/`);

      if (!response.ok) {
        let errorMessage = `Erreur lors de la récupération des produits. Status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      const data: Product[] = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  }

  async getProductById(productId: string | number): Promise<Product> {
    try {
      const response = await this.fetchWithAuth(
          `${this.baseUrl}/products/${productId}/`
      );

      if (!response.ok) {
        let errorMessage = `Erreur lors de la récupération du produit. Status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      const data: Product = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching product ${productId}:`, error);
      throw error;
    }
  }

  async searchProducts(query: string): Promise<Product[]> {
    try {
      // Use URLSearchParams to properly encode query parameters
      const params = new URLSearchParams({ q: query });

      const response = await this.fetchWithAuth(
          `${this.baseUrl}/products/search/?${params.toString()}`
      );

      if (!response.ok) {
        let errorMessage = `Erreur lors de la recherche des produits. Status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      const data: Product[] = await response.json();
      return data;
    } catch (error) {
      console.error("Error searching products:", error);
      throw error;
    }
  }

  async addProduct(productData: Omit<Product, "id">): Promise<Product> {
    try {
      const response = await this.fetchWithAuth(`${this.baseUrl}/products/`, {
        method: "POST",
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        let errorMessage = `Erreur lors de l'ajout du produit. Status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      const data: Product = await response.json();
      return data;
    } catch (error) {
      console.error("Error adding product:", error);
      throw error;
    }
  }

  async updateProduct(
      productId: string | number,
      productData: Partial<Product>
  ): Promise<Product> {
    try {
      const response = await this.fetchWithAuth(
          `${this.baseUrl}/products/${productId}/`,
          {
            method: "PUT",
            body: JSON.stringify(productData),
          }
      );

      if (!response.ok) {
        let errorMessage = `Erreur lors de la mise à jour du produit. Status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      const data: Product = await response.json();
      return data;
    } catch (error) {
      console.error(`Error updating product ${productId}:`, error);
      throw error;
    }
  }

  async deleteProduct(productId: string | number): Promise<void> {
    try {
      const response = await this.fetchWithAuth(
          `${this.baseUrl}/products/${productId}/`,
          {
            method: "DELETE",
          }
      );

      if (!response.ok) {
        let errorMessage = `Erreur lors de la suppression du produit. Status: ${response.status}`;
        try {
          const errorData: ErrorResponse = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If error parsing fails, use default message
        }
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error(`Error deleting product ${productId}:`, error);
      throw error;
    }
  }
}

export const apiService = ApiService.getInstance();
