import { Button, Divider, Text, User } from '@geist-ui/core';
import { Formik } from 'formik';
import { useState } from 'react';
import ReactCountryFlag from 'react-country-flag';
import {
      HiLocation,
      HiClock,
      HiFlag,
      HiTrash,
      HiUserPlus,
      HiTicket,
} from '../config/icons';
import CreateTicket from './createTicketForCustomer';

const TicketInfoForm = ({ activeCustomerObj }) => {
      const [errorMessage, setErrorMessage] = useState('');
      
      // Protection contre les données manquantes
      if (!activeCustomerObj) {
            return (
                  <div className="ticket-info-form">
                        <Text>Aucun utilisateur sélectionné</Text>
                  </div>
            );
      }

      // Données par défaut si ipInfo est manquant
      const ipInfo = activeCustomerObj.ipInfo || {
            state: 'Non défini',
            country: 'Non défini',
            timeZone: 'Non défini',
            countryCode: 'US'
      };

      return (
            <div className="ticket-info-form">
                  <User
                        text="A"
                        name={activeCustomerObj.idString || activeCustomerObj.name || 'Utilisateur'}
                        style={{ padding: '20px 0px' }}
                  >
                        {activeCustomerObj.email || 'Email non défini'}
                  </User>
                  <div className="svg-span">
                        <HiLocation />
                        <span>
                              {ipInfo.state}, {ipInfo.country}
                        </span>
                  </div>
                  <div className="svg-span">
                        <HiClock />
                        <span>{ipInfo.timeZone}</span>
                  </div>
                  <div className="svg-span">
                        <HiFlag />
                        <span>
                              <ReactCountryFlag
                                    countryCode={ipInfo.countryCode}
                              />
                        </span>
                  </div>
                  <br />
                  <CreateTicket
                        btnType="primary"
                        activeCustomerObj={activeCustomerObj}
                  />
                  <Text h4 style={{ fontWeight: 500 }} mb={0}>
                        Team members
                  </Text>
                  <div className="team-member">
                        <User
                              src="https://static.generated.photos/vue-static/home/hero/3.png"
                              name="Witt"
                        />
                        <div className="team-member-actions">
                              <HiTrash />
                        </div>
                  </div>
                  <Divider />
                  <div className="team-member">
                        <User
                              src="https://static.generated.photos/vue-static/home/hero/1.png"
                              name="Raquel"
                        />
                        <div className="team-member-actions">
                              <HiTrash />
                        </div>
                  </div>
                  <div className="team-member">
                        <User src="" name="Add new member">
                              <HiUserPlus />
                        </User>
                  </div>
            </div>
      );
};

export default TicketInfoForm;
