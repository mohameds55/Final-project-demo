import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.scss',
})
export class SideBarComponent {
  permissions: string[] = [];
  destroy$ = new Subject<void>();
  constructor(private router: Router) {}
  ngOnInit(): void {}
  isRouteActive(routes: string[]): boolean {
    return routes.some((route) => this.router.url.includes(route));
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
