import React from 'react';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useAppSelector } from '../app/hooks';

const HomePage: React.FC = () => {
  const weather = useAppSelector((state) => state.weather.lastUpdate);
  const fxRate = useAppSelector((state) => state.fxRate.lastUpdate);

  return (
    <div className="app-shell">
      <header>
        <h1>Песочница плагинов вендинга</h1>
        <p>Тудулист + периодические плагины (погода и курс USD/RUB)</p>
      </header>
      <main>
        <section className="todo-panel">
          <h2>Список задач</h2>
          <TodoForm />
          <TodoList />
        </section>
        <section className="plugin-panel">
          <h2>Плагины</h2>

          <article className="plugin-card">
            <h3>Погода</h3>
            {weather ? (
              <dl>
                <dt>Локация</dt>
                <dd>{weather.location}</dd>
                <dt>Температура</dt>
                <dd>
                  {weather.temperatureC !== null
                    ? `${weather.temperatureC.toFixed(1)} °C`
                    : '—'}
                </dd>
                <dt>Ветер</dt>
                <dd>
                  {weather.windspeed !== null
                    ? `${weather.windspeed.toFixed(1)} м/с`
                    : '—'}
                </dd>
                <dt>Получено</dt>
                <dd>{new Date(weather.observedAt).toLocaleTimeString('ru-RU')}</dd>
                <dt>Источник</dt>
                <dd>{weather.source}</dd>
              </dl>
            ) : (
              <div className="empty-state">Данные ещё не пришли</div>
            )}
          </article>

          <article className="plugin-card">
            <h3>Курс валют</h3>
            {fxRate ? (
              <dl>
                <dt>Пара</dt>
                <dd>
                  {fxRate.base}/{fxRate.quote}
                </dd>
                <dt>Курс</dt>
                <dd>
                  {fxRate.rate !== null ? fxRate.rate.toFixed(3) : '—'}
                </dd>
                <dt>Получено</dt>
                <dd>{new Date(fxRate.fetchedAt).toLocaleTimeString('ru-RU')}</dd>
                <dt>Источник</dt>
                <dd>{fxRate.source}</dd>
              </dl>
            ) : (
              <div className="empty-state">Данные ещё не пришли</div>
            )}
          </article>
        </section>
      </main>
    </div>
  );
};

export default HomePage;