import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'employeeFilter',
  pure: false
})
export class EmployeeFilterPipe implements PipeTransform {

transform(employees: any[] | null | undefined, searchText: string): any[] {
    // Defensive: if no employees array, return empty array to avoid template errors
    if (!employees) {
      return [];
    }

    // If searchText is empty or not provided, return original list
    if (!searchText) {
      return employees;
    }

    const query = (searchText || '').toString().toLowerCase();

    return employees.filter(emp => {
      if (!emp) { return false; }
      const first = emp.firstName ? String(emp.firstName).toLowerCase() : '';
      const last = emp.lastName ? String(emp.lastName).toLowerCase() : '';
      const email = emp.emailId ? String(emp.emailId).toLowerCase() : '';
      const dept = emp.department && emp.department.name ? String(emp.department.name).toLowerCase() : '';
      const job = emp.jobTitle ? String(emp.jobTitle).toLowerCase() : '';

      return first.includes(query) || last.includes(query) || email.includes(query) || dept.includes(query) || job.includes(query);
    });
  }

}
