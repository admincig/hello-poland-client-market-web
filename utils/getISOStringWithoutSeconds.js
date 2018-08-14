export default dateObj => `${dateObj.toISOString().slice(0, -8)}Z`;
