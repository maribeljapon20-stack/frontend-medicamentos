import { Service } from '@angular/core';

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MedicamentoService {
  private apiUrl = 'http://localhost:8080/api/medicamentos';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const credenciales = btoa('admin:12345');
    return new HttpHeaders({
      'Authorization': 'Basic ' + credenciales,
      'Content-Type': 'application/json'
    });
  }

  getMedicamentos(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getHeaders() });
  }

  getMedicamento(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  createMedicamento(medicamento: any): Observable<any> {
    return this.http.post(this.apiUrl, medicamento, { headers: this.getHeaders() });
  }

  updateMedicamento(id: number, medicamento: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, medicamento, { headers: this.getHeaders() });
  }

  deleteMedicamento(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
