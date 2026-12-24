import { client, unwrap, unwrapPage } from '@/lib/api/client';
import type { ApiResponse } from '@/types/api';
import type {
  Consultation,
  ConsultationListQuery,
  SubmitConsultationRequest,
  UpdateConsultationRequest,
} from '@/types/consultations';

export const consultationsApi = {
  submit: (body: SubmitConsultationRequest) =>
    client.post<ApiResponse<null>>('/consultations', body).then(unwrap),
  findMany: (query: ConsultationListQuery) =>
    client.get<ApiResponse<Consultation[]>>('/consultations', { params: query }).then(unwrapPage),
  findOne: (id: string) => client.get<ApiResponse<Consultation>>(`/consultations/${id}`).then(unwrap),
  update: (id: string, body: UpdateConsultationRequest) =>
    client.patch<ApiResponse<Consultation>>(`/consultations/${id}`, body).then(unwrap),
  remove: (id: string) => client.delete<ApiResponse<null>>(`/consultations/${id}`).then(unwrap),
};
