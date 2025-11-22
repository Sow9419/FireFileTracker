import React from 'react';
import { TYPE_COLORS } from '../constants';
import { TaskType } from '../types';

export const Badge = ({ type }: { type: TaskType }) => (
  <span className={`px-2 py-0.5 text-xs font-medium rounded border ${TYPE_COLORS[type]}`}>
    {type}
  </span>
);