import { Type } from '@angular/core';

export interface TabsListModel {
  value: string;
  title: string;
  content: Type<any>;
  inputs: Record<string, unknown>;
  loaded?: boolean; // ✅ tracks if tab has been visited/loaded
  key?: number; // ✅ add this
}
