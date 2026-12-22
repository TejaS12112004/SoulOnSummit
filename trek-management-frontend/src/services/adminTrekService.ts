import apiClient from '@/api/apiClient';
import type { ApiResponse, PageResponse } from '@/types/api';
import type { 
  TrekResponse, 
  TrekSummaryResponse, 
  CreateTrekRequest, 
  UpdateTrekRequest,
  CreateItineraryDayRequest,
  UpdateItineraryDayRequest,
  ItineraryDayResponse,
  TrekFilterRequest,
  DepartureResponse,
  CreateDepartureRequest,
  UpdateDepartureRequest,
  HighlightRequest,
  FaqRequest
} from '@/types/trek';

class AdminTrekService {
  // ── TREK MANAGEMENT ───────────────────────────────────────────────────────

  async listAdminTreks(filter: TrekFilterRequest = {}): Promise<PageResponse<TrekSummaryResponse>> {
    const response = await apiClient.get<ApiResponse<PageResponse<TrekSummaryResponse>>>('/admin/treks', { params: filter });
    return response.data.data;
  }

  async getAdminTrekById(id: string): Promise<TrekResponse> {
    const response = await apiClient.get<ApiResponse<TrekResponse>>(`/admin/treks/${id}`);
    return response.data.data;
  }

  async createTrek(data: CreateTrekRequest): Promise<TrekResponse> {
    const response = await apiClient.post<ApiResponse<TrekResponse>>('/admin/treks', data);
    return response.data.data;
  }

  async updateTrek(id: string, data: UpdateTrekRequest): Promise<TrekResponse> {
    const response = await apiClient.put<ApiResponse<TrekResponse>>(`/admin/treks/${id}`, data);
    return response.data.data;
  }

  async deleteTrek(id: string): Promise<void> {
    await apiClient.delete(`/admin/treks/${id}`);
  }

  async publishTrek(id: string): Promise<void> {
    await apiClient.patch(`/admin/treks/${id}/publish`);
  }

  async unpublishTrek(id: string): Promise<void> {
    await apiClient.patch(`/admin/treks/${id}/unpublish`);
  }

  async featureTrek(id: string, featured: boolean): Promise<void> {
    await apiClient.patch(`/admin/treks/${id}/feature`, null, { params: { featured } });
  }

  // ── ITINERARY MANAGEMENT ──────────────────────────────────────────────────

  async createItineraryDay(trekId: string, data: CreateItineraryDayRequest): Promise<ItineraryDayResponse> {
    const response = await apiClient.post<ApiResponse<ItineraryDayResponse>>(`/admin/treks/${trekId}/itinerary`, data);
    return response.data.data;
  }

  async updateItineraryDay(dayId: string, data: UpdateItineraryDayRequest): Promise<ItineraryDayResponse> {
    const response = await apiClient.put<ApiResponse<ItineraryDayResponse>>(`/admin/itinerary/${dayId}`, data);
    return response.data.data;
  }

  async deleteItineraryDay(dayId: string): Promise<void> {
    await apiClient.delete(`/admin/itinerary/${dayId}`);
  }

  // ── HIGHLIGHT MANAGEMENT ──────────────────────────────────────────────────

  async createHighlight(trekId: string, data: HighlightRequest): Promise<void> {
    await apiClient.post(`/admin/treks/${trekId}/highlights`, data);
  }

  async updateHighlight(highlightId: string, data: HighlightRequest): Promise<void> {
    await apiClient.put(`/admin/highlights/${highlightId}`, data);
  }

  async deleteHighlight(highlightId: string): Promise<void> {
    await apiClient.delete(`/admin/highlights/${highlightId}`);
  }

  // ── FAQ MANAGEMENT ────────────────────────────────────────────────────────

  async createFaq(trekId: string, data: FaqRequest): Promise<void> {
    await apiClient.post(`/admin/treks/${trekId}/faqs`, data);
  }

  async updateFaq(faqId: string, data: FaqRequest): Promise<void> {
    await apiClient.put(`/admin/faqs/${faqId}`, data);
  }

  async deleteFaq(faqId: string): Promise<void> {
    await apiClient.delete(`/admin/faqs/${faqId}`);
  }

  // ── DEPARTURE MANAGEMENT ──────────────────────────────────────────────────

  async createDeparture(trekId: string, data: CreateDepartureRequest): Promise<DepartureResponse> {
    const response = await apiClient.post<ApiResponse<DepartureResponse>>(`/admin/treks/${trekId}/departures`, data);
    return response.data.data;
  }

  async updateDeparture(trekId: string, departureId: string, data: UpdateDepartureRequest): Promise<DepartureResponse> {
    const response = await apiClient.put<ApiResponse<DepartureResponse>>(`/admin/treks/${trekId}/departures/${departureId}`, data);
    return response.data.data;
  }

  async deleteDeparture(trekId: string, departureId: string): Promise<void> {
    await apiClient.delete(`/admin/treks/${trekId}/departures/${departureId}`);
  }

  async changeDepartureStatus(trekId: string, departureId: string, status: string): Promise<DepartureResponse> {
    const response = await apiClient.patch<ApiResponse<DepartureResponse>>(`/admin/treks/${trekId}/departures/${departureId}/status`, null, {
      params: { status }
    });
    return response.data.data;
  }

  // ── STORAGE MANAGEMENT ────────────────────────────────────────────────────

  async uploadTrekCover(trekId: string, file: File): Promise<{ publicUrl: string }> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post<ApiResponse<{ publicUrl: string }>>(
      `/admin/storage/treks/${trekId}/cover`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return response.data.data;
  }

  async uploadTrekItineraryPdf(trekId: string, file: File): Promise<{ publicUrl: string }> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post<ApiResponse<{ publicUrl: string }>>(
      `/admin/storage/treks/${trekId}/itinerary`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return response.data.data;
  }
}

export default new AdminTrekService();
