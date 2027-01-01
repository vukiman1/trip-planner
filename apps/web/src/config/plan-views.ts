export enum PlanView {
  Timeline = 'timeline',
  Spending = 'spending',
  Activities = 'activities',
}

export const PLAN_VIEW_OPTIONS = [
  { value: PlanView.Timeline, label: 'Thời gian' },
  { value: PlanView.Spending, label: 'Chi tiêu' },
  { value: PlanView.Activities, label: 'Hoạt động' },
] as const
