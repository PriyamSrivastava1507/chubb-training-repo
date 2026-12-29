import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  department: string;
  salary: number;
}

@Service()
export class EmployeeService {
    private http = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:5188/api/Employees';

    getEmployees() {
        return this.http.get<Employee[]>(this.apiUrl);
    }

    getEmployeeById(id: string) {
        if (!id || id.trim() === '' || isNaN(Number(id))) {
            return null;
        }
        return this.http.get<Employee>(`${this.apiUrl}/${id}`);
    }

    createEmployee(employee: Omit<Employee, 'id'>) {
        return this.http.post<Employee>(this.apiUrl, employee);
    }

    updateEmployee(id: string, employee: Employee) {
        if (!id || id.trim() === '' || isNaN(Number(id))) {
            return null;
        }
        return this.http.put<Employee>(`${this.apiUrl}/${id}`, employee);
    }

    deleteEmployee(id: number) {
        if (!id || isNaN(id)) {
            return null;
        }
        return this.http.delete(`${this.apiUrl}/${id}`);
    }

}
