'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Video,
  Phone,
  Users,
  ExternalLink,
  Plus,
} from 'lucide-react';

type CalendarEvent = {
  id: string;
  title: string;
  type: 'discovery' | 'clarity' | 'follow-up' | 'coaching' | 'team';
  assignee: string;
  assigneeAvatar: string;
  contact: string;
  time: string;
  duration: number;
  date: string;
};

const teamMembers = [
  { name: 'Carlos Mendoza', avatar: 'CM', color: 'bg-blue-500' },
  { name: 'Maria Gonzalez', avatar: 'MG', color: 'bg-emerald-500' },
  { name: 'Roberto Silva', avatar: 'RS', color: 'bg-amber-500' },
];

const events: CalendarEvent[] = [
  { id: '1', title: 'Discovery Call', type: 'discovery', assignee: 'Carlos Mendoza', assigneeAvatar: 'CM', contact: 'Ana Garcia', time: '09:00', duration: 30, date: '2026-05-05' },
  { id: '2', title: 'Clarity Call', type: 'clarity', assignee: 'Maria Gonzalez', assigneeAvatar: 'MG', contact: 'Sofia Martinez', time: '10:00', duration: 45, date: '2026-05-05' },
  { id: '3', title: 'Coaching Session', type: 'coaching', assignee: 'Carlos Mendoza', assigneeAvatar: 'CM', contact: 'David Park', time: '11:30', duration: 60, date: '2026-05-05' },
  { id: '4', title: 'Follow-up Call', type: 'follow-up', assignee: 'Roberto Silva', assigneeAvatar: 'RS', contact: 'James Wilson', time: '14:00', duration: 15, date: '2026-05-05' },
  { id: '5', title: 'Team Meeting', type: 'team', assignee: 'Maria Gonzalez', assigneeAvatar: 'MG', contact: 'All Team', time: '15:00', duration: 30, date: '2026-05-05' },
  { id: '6', title: 'Discovery Call', type: 'discovery', assignee: 'Roberto Silva', assigneeAvatar: 'RS', contact: 'Robert Chen', time: '09:30', duration: 30, date: '2026-05-06' },
  { id: '7', title: 'Clarity Call', type: 'clarity', assignee: 'Carlos Mendoza', assigneeAvatar: 'CM', contact: 'Thomas Brown', time: '11:00', duration: 45, date: '2026-05-06' },
  { id: '8', title: 'Coaching Session', type: 'coaching', assignee: 'Maria Gonzalez', assigneeAvatar: 'MG', contact: 'Elena Rodriguez', time: '13:00', duration: 60, date: '2026-05-06' },
  { id: '9', title: 'Discovery Call', type: 'discovery', assignee: 'Carlos Mendoza', assigneeAvatar: 'CM', contact: 'New Lead', time: '10:00', duration: 30, date: '2026-05-07' },
  { id: '10', title: 'Follow-up Call', type: 'follow-up', assignee: 'Roberto Silva', assigneeAvatar: 'RS', contact: 'Carla Santos', time: '15:30', duration: 15, date: '2026-05-07' },
  { id: '11', title: 'Clarity Call', type: 'clarity', assignee: 'Maria Gonzalez', assigneeAvatar: 'MG', contact: 'Michael Davis', time: '09:00', duration: 45, date: '2026-05-08' },
  { id: '12', title: 'Team Meeting', type: 'team', assignee: 'Carlos Mendoza', assigneeAvatar: 'CM', contact: 'All Team', time: '16:00', duration: 30, date: '2026-05-08' },
];

const typeStyles: Record<string, { bg: string; icon: typeof Video }> = {
  discovery: { bg: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400', icon: Phone },
  clarity: { bg: 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400', icon: Video },
  'follow-up': { bg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400', icon: Phone },
  coaching: { bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400', icon: Video },
  team: { bg: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400', icon: Users },
};

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const hours = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

export default function CalendarPage() {
  const [weekOffset, setWeekOffset] = useState(0);

  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() + 1 + weekOffset * 7);

  const weekDates = days.map((_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const weekLabel = `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${new Date(weekStart.getTime() + 4 * 86400000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

  function getEventsForSlot(date: string, hour: string) {
    return events.filter((e) => {
      if (e.date !== date) return false;
      const eventHour = parseInt(e.time.split(':')[0]);
      const slotHour = parseInt(hour.split(':')[0]);
      return eventHour === slotHour;
    });
  }

  const totalThisWeek = events.filter((e) => weekDates.includes(e.date)).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Calendar</h1>
          <p className="text-muted-foreground">Team schedule synced with Cal.com</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <CalendarIcon className="h-3 w-3" /> Cal.com Synced
          </Badge>
          <Button variant="outline" size="sm" className="gap-1">
            <ExternalLink className="h-3.5 w-3.5" /> Open Cal.com
          </Button>
        </div>
      </div>

      {/* Team overview */}
      <div className="grid gap-4 md:grid-cols-4">
        {teamMembers.map((member) => {
          const memberEvents = events.filter((e) => weekDates.includes(e.date) && e.assignee === member.name);
          return (
            <Card key={member.name}>
              <CardContent className="flex items-center gap-3 p-4">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className={`text-xs text-white ${member.color}`}>{member.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{member.name}</p>
                  <p className="text-xs text-muted-foreground">{memberEvents.length} meetings this week</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
              <CalendarIcon className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalThisWeek}</p>
              <p className="text-xs text-muted-foreground">Total this week</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Week navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setWeekOffset((w) => w - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[180px] text-center">{weekLabel}</span>
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setWeekOffset((w) => w + 1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setWeekOffset(0)}>Today</Button>
        </div>
        <div className="flex items-center gap-2">
          {Object.entries(typeStyles).map(([type, style]) => {
            const Icon = style.icon;
            return (
              <Badge key={type} variant="outline" className="gap-1 text-xs">
                <Icon className="h-3 w-3" />
                {type.replace('-', ' ')}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Calendar grid */}
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b">
                <th className="w-16 p-2 text-xs text-muted-foreground"></th>
                {days.map((day, i) => (
                  <th key={day} className="p-2 text-center border-l">
                    <p className="text-xs text-muted-foreground">{day}</p>
                    <p className="text-lg font-semibold">{weekStart.getDate() + i}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hours.map((hour) => (
                <tr key={hour} className="border-b last:border-0">
                  <td className="p-2 text-xs text-muted-foreground text-right align-top">{hour}</td>
                  {weekDates.map((date) => {
                    const slotEvents = getEventsForSlot(date, hour);
                    return (
                      <td key={`${date}-${hour}`} className="p-1 border-l align-top min-h-[60px]">
                        {slotEvents.map((event) => {
                          const style = typeStyles[event.type];
                          const Icon = style.icon;
                          return (
                            <div key={event.id} className={`rounded-md px-2 py-1.5 mb-1 text-xs ${style.bg} cursor-pointer hover:opacity-80 transition-opacity`}>
                              <div className="flex items-center gap-1">
                                <Icon className="h-3 w-3 shrink-0" />
                                <span className="font-medium truncate">{event.title}</span>
                              </div>
                              <div className="flex items-center gap-1 mt-0.5 opacity-70">
                                <Clock className="h-2.5 w-2.5" />
                                <span>{event.time} ({event.duration}min)</span>
                              </div>
                              <div className="mt-0.5 opacity-70 truncate">{event.contact}</div>
                            </div>
                          );
                        })}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
