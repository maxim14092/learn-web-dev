import { getSlotsForDate, today } from './database.js';

const DELAY_MS = 650;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

export function mockApiPlugin() {
  return {
    name: 'mock-booking-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost');
        if (!url.pathname.startsWith('/api/')) return next();

        if (req.method !== 'GET') {
          return sendJson(res, 405, { message: 'Метод не поддерживается.' });
        }

        await wait(DELAY_MS);

        if (url.searchParams.get('error') === '1') {
          return sendJson(res, 500, {
            message: 'Не удалось загрузить данные. Попробуйте ещё раз.'
          });
        }

        if (url.pathname === '/api/booking/today') {
          return sendJson(res, 200, today);
        }

        if (url.pathname === '/api/slots') {
          const day = Number(url.searchParams.get('day'));
          const month = Number(url.searchParams.get('month'));
          const year = Number(url.searchParams.get('year'));

          if (!Number.isInteger(day) || day < 1 || day > 31 ||
              !Number.isInteger(month) || month < 0 || month > 11 ||
              !Number.isInteger(year) || year < 1) {
            return sendJson(res, 400, { message: 'Передана некорректная дата.' });
          }

          return sendJson(res, 200, {
            date: { day, month, year },
            slots: getSlotsForDate(day, month, year)
          });
        }

        return sendJson(res, 404, { message: 'Такой адрес API не найден.' });
      });
    }
  };
}
