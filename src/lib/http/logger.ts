type LogLevel = 'info' | 'warn' | 'error';

function log(level: LogLevel, message: string, context?: unknown): void {
  if (import.meta.env.DEV) {
    console[level](message, context);
  }
}

export const logger = {
  info: (message: string, context?: unknown) => {
    log('info', message, context);
  },
  warn: (message: string, context?: unknown) => {
    log('warn', message, context);
  },
  error: (message: string, context?: unknown) => {
    log('error', message, context);
  },
};
