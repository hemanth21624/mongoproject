const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
const Service = require('./models/Service');

dotenv.config({ path: __dirname + '/.env' });

mongoose.connect(process.env.MONGO_URI);

const users = [
  { _id: 'u-1234', name: 'admin user', email: 'admin@example.com', password: 'password123' },
  { _id: 'u-abcd', name: 'hemanth', email: 'hemanth@example.com', password: 'password123' }
];

const vehicles = [
  { _id: 1101, ownerid: users[1]._id, name: 'honda activa', regno: 'ka01ab1234', type: 'scooter', buydt: '2022-05-10', servicesneeded: '' },
  { _id: 1102, ownerid: users[1]._id, name: 'hyundai i20', regno: 'ka03xy9876', type: 'car', buydt: '2020-01-15', servicesneeded: '' },
  { _id: 1103, ownerid: users[0]._id, name: 'royal enfield', regno: 'mh12pq5678', type: 'bike', buydt: '2023-03-20', servicesneeded: 'chain lube' }
];

const services = [
  { _id: 2101, vid: 1101, vehiclename: 'honda activa', vehicleregno: 'ka01ab1234', sdt: '2024-06-01', stype: 'oil change', cost: 1500, center: 'pumpwell main branch', nxtdt: '2024-08-01', notes: 'changed oil', status: 'pending', paymentmode: 'cash', paymentid: '' },
  { _id: 2102, vid: 1101, vehiclename: 'honda activa', vehicleregno: 'ka01ab1234', sdt: '2024-01-10', stype: 'repair', cost: 3500, center: 'kadri motors', nxtdt: '2024-07-10', notes: 'brake pad replacement', status: 'completed', paymentmode: 'upi', paymentid: 'UPI987654321' },
  { _id: 2103, vid: 1102, vehiclename: 'hyundai i20', vehicleregno: 'ka03xy9876', sdt: '2023-12-05', stype: 'engine repair', cost: 8000, center: 'urwa store garage', nxtdt: '2024-12-05', notes: 'engine tuning', status: 'completed', paymentmode: 'card', paymentid: 'TXN11223344' },
  { _id: 2104, vid: 1102, vehiclename: 'hyundai i20', vehicleregno: 'ka03xy9876', sdt: '2024-05-20', stype: 'washing', cost: 400, center: 'derebail auto clinic', nxtdt: '2024-06-20', notes: 'full body wash', status: 'completed', paymentmode: 'cash', paymentid: '' },
  { _id: 2105, vid: 1103, vehiclename: 'royal enfield', vehicleregno: 'mh12pq5678', sdt: '2024-02-15', stype: 'oil change', cost: 2500, center: 'bendoorwell pitstop', nxtdt: '2024-08-15', notes: 'regular service', status: 'completed', paymentmode: 'upi', paymentid: 'UPI77889900' }
];

const importData = async () => {
  try {
    await User.deleteMany();
    await Vehicle.deleteMany();
    await Service.deleteMany();

    await User.insertMany(users);
    await Vehicle.insertMany(vehicles);
    await Service.insertMany(services);

    console.log('Data Imported...');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Vehicle.deleteMany();
    await Service.deleteMany();

    console.log('Data Destroyed...');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
