import { Database, Terminal } from 'lucide-react';

export function MoodleBotPreview() {
  return (
    <div className="h-full flex flex-col justify-between p-5 bg-deep">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />
          <span className="text-xs font-medium text-primary truncate">
            Moodle Attendance Bot
          </span>
        </div>
        <span className="font-mono text-xs text-secondary shrink-0">
          systemd · 24/7
        </span>
      </div>

      <div className="my-4 rounded-lg bg-surface border border-line p-4 font-mono text-xs space-y-2">
        <div className="text-muted">
          $ systemctl status moodle-bot.service
        </div>
        <div className="text-secondary">
          Active: running · Ubuntu VPS async worker
        </div>
        <div className="text-primary">
          [worker] LMS attendance verified ·{' '}
          <span className="text-accent">submitted</span>
        </div>
        <div className="text-muted flex items-center justify-between pt-2 border-t border-line">
          <span>SQLite WAL</span>
          <span>Fernet AES-128</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-muted pt-3 border-t border-line">
        <span className="inline-flex items-center gap-1.5">
          <Database className="w-4 h-4 text-muted" strokeWidth={1.5} />
          python-telegram-bot
        </span>
        <span className="text-secondary">Ubuntu VPS</span>
      </div>
    </div>
  );
}
