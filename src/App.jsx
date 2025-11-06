import React, { useState } from 'react';

const ComponentSelector = ({ name, options, selectedOption, onSelect }) => {
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0">{name}</h5>
      </div>
      <div className="d-flex flex-wrap">
        {options.map((option, index) => {
          const isSelected = selectedOption?.name === option.name;
          return (
            <button
              key={index}
              onClick={() => onSelect(option)}
              type="button"
              className={`btn me-2 mb-2 ${isSelected ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              <div className="d-flex flex-column">
                <span className="fw-semibold">{option.name}</span>
                <small className="text-muted">{option.price} HUF</small>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const App = () => {
  const [processor, setProcessor] = useState(null);
  const [memory, setMemory] = useState(null);
  const [power, setPower] = useState(null);
  const [motherboard, setMotherboard] = useState(null);
  const [ssd, setSsd] = useState(null);
  const [gpu, setGpu] = useState(null);

  const processors = [
    { name: 'Intel i5', price: 50000 },
    { name: 'Intel i7', price: 75000 },
    { name: 'Intel i9', price: 140000 },
  ];
 
  const memories = [
    { name: '8GB RAM', price: 12000 },
    { name: '16GB RAM', price: 25000 },
    { name: '32GB RAM', price: 45000 },
  ];

  const powers = [
    { name: '500W Tápegység', price: 15000 },
    { name: '750W Tápegység', price: 22000 },
    { name: '650W Tápegység', price: 18000 },
  ];

  const motherboards = [
    { name: 'ASUS Prime', price: 30000 },
    { name: 'MSI Pro', price: 35000 },
    { name: 'Gigabyte Aorus', price: 40000 },
  ];

  const ssds = [
    { name: '256GB SSD', price: 20000 },
    { name: '512GB SSD', price: 35000 },
    { name: '1TB SSD', price: 60000 },
  ];

  const GPU = [
    { name: 'NVIDIA GTX 1660', price: 80000 },
    { name: 'NVIDIA RTX 3060', price: 120000 },
    { name: 'AMD Radeon RX 6600', price: 95000 },
  ];

  const totalPrice = (processor?.price || 0) + (memory?.price || 0) + (power?.price || 0) + (motherboard?.price || 0) + (ssd?.price || 0) + (gpu?.price || 0);

  return (
    <div className="container py-4">
      <header className="mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="mb-0">Számítógép összeszerelő</h2>
        </div>
      </header>

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Komponensek</h5>
              <ComponentSelector
                name="Processzor"
                options={processors}
                selectedOption={processor}
                onSelect={setProcessor}
              />
              <ComponentSelector
                name="Memória"
                options={memories}
                selectedOption={memory}
                onSelect={setMemory}
              />
              <ComponentSelector
                name="Tápegység"
                options={powers}
                selectedOption={power}
                onSelect={setPower}
              />
              <ComponentSelector
                name="Alaplap"
                options={motherboards}
                selectedOption={motherboard}
                onSelect={setMotherboard}
              />
              <ComponentSelector
                name="SSD"
                options={ssds}
                selectedOption={ssd}
                onSelect={setSsd}
              />
              <ComponentSelector
                name="Grafikus kártya"
                options={GPU}
                selectedOption={gpu}
                onSelect={setGpu}
              />
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Kiválasztott komponensek</h5>
              <ul className="list-group list-group-flush mb-3">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Processzor  </span>
                  <strong>{processor?.name ?? '-'} <small className="text-muted">{processor?.price ? `${processor.price} HUF` : ''}</small></strong>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Memória  </span>
                  <strong>{memory?.name ?? '-'} <small className="text-muted">{memory?.price ? `${memory.price} HUF` : ''}</small></strong>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Tápegység  </span>
                  <strong>{power?.name ?? '-'} <small className="text-muted">{power?.price ? `${power.price} HUF` : ''}</small></strong>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Alaplap  </span>
                  <strong>{motherboard?.name ?? '-'} <small className="text-muted">{motherboard?.price ? `${motherboard.price} HUF` : ''}</small></strong>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>SSD  </span>
                  <strong>{ssd?.name ?? '-'} <small className="text-muted">{ssd?.price ? `${ssd.price} HUF` : ''}</small></strong>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Grafikus kártya  </span>
                  <strong>{gpu?.name ?? '-'} <small className="text-muted">{gpu?.price ? `${gpu.price} HUF` : ''}</small></strong>
                </li>
              </ul>
              <div className="d-flex justify-content-between align-items-center">
                <div className="fs-5">Összesen:</div>
                <div className="fs-4 fw-bold">{totalPrice} HUF</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default App;


