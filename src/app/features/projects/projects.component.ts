import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/i18n/language.service';
import { ProjectGroup, ProjectItem } from '../../core/models/project.model';
import { ProjectService } from '../../core/services/project.service';

interface ProjectTab {
  id: ProjectGroup;
  label: string;
  description: string;
  projects: ProjectItem[];
}

const TAB_ORDER: ProjectGroup[] = ['sulamerica', 'palmsoft', 'personal'];

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {

  private readonly projectService = inject(ProjectService);

  readonly t = inject(LanguageService).t;
  readonly activeTabId = signal<ProjectGroup>(TAB_ORDER[0]);

  readonly tabs = computed<ProjectTab[]>(() => {
    const projects = this.projectService.projects();
    const tabText = this.t().projects.tabs;

    return TAB_ORDER.map(id => ({
      id,
      label: tabText[id].label,
      description: tabText[id].description,
      projects: projects
        .filter(project => project.group === id)
        .sort((a, b) => Number(b.featured) - Number(a.featured))
    }));
  });

  readonly activeTab = computed(() =>
    this.tabs().find(tab => tab.id === this.activeTabId()) ?? this.tabs()[0]
  );

  selectTab(id: ProjectGroup): void {
    this.activeTabId.set(id);
  }

  onTabKeydown(event: KeyboardEvent, index: number): void {
    const offsets: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    const offset = offsets[event.key];
    if (offset === undefined) {
      return;
    }
    event.preventDefault();
    const next = (index + offset + TAB_ORDER.length) % TAB_ORDER.length;
    this.selectTab(TAB_ORDER[next]);
    const buttons = (event.currentTarget as HTMLElement).parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons?.[next]?.focus();
  }
}
