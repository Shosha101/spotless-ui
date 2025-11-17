
import React, { useState, useEffect } from 'react';
import serviceService from '../services/serviceService';

const ServiceList = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    serviceService.getAllServices()
      .then(response => {
        setServices(response.data);
      })
      .catch(error => {
        console.error('Error fetching services:', error);
      });
  }, []);

  return (
    <div>
      <h2>Services</h2>
      <ul>
        {services.map(service => (
          <li key={service.id}>{service.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceList;
