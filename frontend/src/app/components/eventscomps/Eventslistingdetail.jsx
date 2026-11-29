const Detaljeprodukt = ({ detailevent }) => {
  return (
    <div>
      <div>
        <h2>{detailevent.title}</h2>
        <p>{detailevent.description}</p>
      </div>
    </div>
  );
};

export default Detaljeprodukt;
