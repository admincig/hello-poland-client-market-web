const getTicketsAsList = (tickets) => tickets.reduce((next, ticket) => {
  const { city, id, name } = ticket;

  const tickets = ticket.entries.reduce((next, entry) => {
    let result = {...next};

    if (next[entry.date]) {
      result[entry.date].push(entry);
    } else {
      result[entry.date] = [entry];
    }

    return result;
  }, {});

  const result = Object.values(tickets).map((entries) => ({
    city,
    entries,
    id,
    name,
  }));

  return [
    ...next,
    ...result,
  ];
}, []);

export default {
  getTicketsAsList,
}
