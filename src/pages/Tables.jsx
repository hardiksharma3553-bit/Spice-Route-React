import { useMemo, useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';

const filters = ['All tables', 'Open', 'Reserved', 'Booked', 'Ordering', 'Served', 'Billed'];
const statusText = { open: 'Open', reserved: 'Reserved', booked: 'Booked', ordering: 'Ordering', served: 'Served', billed: 'Billed' };

export default function Tables() {
  const { tables, setTableStatus, orders, notify } = useRestaurant();
  const [filter, setFilter] = useState('All tables');
  const [selected, setSelected] = useState(null);
  const visibleTables = useMemo(() => filter === 'All tables' ? tables : tables.filter(table => statusText[table.status] === filter), [filter, tables]);
  const selectedTable = tables.find(table => table.id === selected);
  const tableOrders = orders.filter(order => order.tableId === selected);

  function update(table, status) {
    setTableStatus(table.id, status);
    notify(`Table ${table.id} is now ${statusText[status].toLowerCase()}`);
  }

  return (
    <section className="page active-page table-page">
      <div className="ops-heading"><div><span className="ops-kicker">THE DINING ROOM</span><h1 className="page-title">Table status</h1><p>Keep every seat in the house in good hands.</p></div><div className="ops-live"><i /> LIVE FLOOR</div></div>
      <div className="table-stats">{['open', 'reserved', 'booked', 'ordering', 'served', 'billed'].map(status => <div className={`table-stat stat-${status}`} key={status}><span>{statusText[status]}</span><strong>{tables.filter(table => table.status === status).length.toString().padStart(2, '0')}</strong></div>)}</div>
      <div className="table-toolbar"><div className="table-filters">{filters.map(item => <button type="button" key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><span>{visibleTables.length} tables shown</span></div>
      <div className="floor-grid">{visibleTables.map((table, index) => {
        const tableOrder = orders.find(order => order.tableId === table.id);
        return <article key={table.id} className={`floor-table status-${table.status}`} style={{ animationDelay: `${index * 35}ms` }}>
          <button className="table-open-details" type="button" onClick={() => setSelected(table.id)} aria-label={`View table ${table.id}`}>
            <span className="table-number">T{String(table.id).padStart(2, '0')}</span><span className="table-visual"><i /><i /><i /><i /><b>{table.id}</b></span><span className="table-state"><i />{statusText[table.status]}</span><span className="table-seats">{table.seats} seats · {tableOrder ? `Order #${String(tableOrder.id).slice(-5)}` : 'No active order'}</span>
          </button>
          <div className="table-actions">{table.status === 'open' ? <button type="button" onClick={() => update(table, 'reserved')}>Reserve</button> : table.status === 'reserved' || table.status === 'booked' ? <><button type="button" onClick={() => update(table, 'ordering')}>Seat guests</button><button type="button" className="quiet-action" onClick={() => update(table, 'open')}>Release</button></> : table.status === 'ordering' ? <button type="button" onClick={() => update(table, 'served')}>Mark served</button> : table.status === 'served' ? <button type="button" onClick={() => update(table, 'billed')}>Prepare bill</button> : <button type="button" onClick={() => update(table, 'open')}>Clear table</button>}</div>
        </article>;
      })}</div>
      {selectedTable && <div className="table-detail-backdrop" onClick={() => setSelected(null)}><section className="table-detail-panel" role="dialog" aria-modal="true" onClick={event => event.stopPropagation()}><button className="table-detail-close" onClick={() => setSelected(null)} aria-label="Close">×</button><span className="ops-kicker">FLOOR PLAN · TABLE {selectedTable.id}</span><h2>Table {selectedTable.id}</h2><p className="table-detail-status">{statusText[selectedTable.status]} · {selectedTable.seats} seats</p><h3>Current order</h3>{tableOrders.length ? tableOrders.flatMap(order => order.items).map((item, index) => <p className="table-order-line" key={`${item.id}-${index}`}>{item.name}<strong>× {item.qty}</strong></p>) : <p className="table-no-order">No dishes have been sent to this table yet.</p>}{selectedTable.status === 'open' && <button className="table-detail-book" onClick={() => { update(selectedTable, 'reserved'); setSelected(null); }}>Reserve this table</button>}</section></div>}
    </section>
  );
}
