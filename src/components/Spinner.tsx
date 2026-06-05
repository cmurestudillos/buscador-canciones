const Spinner = () => {
  return (
    <div className="spinner-wrapper">
      <div className="eq-loader">
        <div className="eq-loader-bar"></div>
        <div className="eq-loader-bar"></div>
        <div className="eq-loader-bar"></div>
        <div className="eq-loader-bar"></div>
        <div className="eq-loader-bar"></div>
      </div>
      <p className="spinner-text">Buscando...</p>
    </div>
  );
};

export default Spinner;
