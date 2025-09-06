import { db } from '../firebase/config';
import { collection, getDocs, doc, setDoc, updateDoc, deleteDoc, getDoc } from 'firebase/firestore';

// Companies
export const getCompanies = async () => {
  try {
    const companiesCollection = collection(db, 'companies');
    const companiesSnapshot = await getDocs(companiesCollection);
    return companiesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting companies: ", error);
    return [];
  }
};

export const updateCompany = async (companyId, companyData) => {
  try {
    const companyDoc = doc(db, 'companies', companyId);
    await updateDoc(companyDoc, companyData);
    return true;
  } catch (error) {
    console.error("Error updating company: ", error);
    return false;
  }
};

export const deleteCompany = async (companyId) => {
  try {
    const companyDoc = doc(db, 'companies', companyId);
    await deleteDoc(companyDoc);
    return true;
  } catch (error) {
    console.error("Error deleting company: ", error);
    return false;
  }
};

export const getCompanyVehicleTypes = async (companyId) => {
  try {
    const vehicleTypesCollection = collection(db, `Company/${companyId}`);
    const vehicleTypesSnapshot = await getDocs(vehicleTypesCollection);
    return vehicleTypesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting vehicle types: ", error);
    return [];
  }
};

export const getVehicleSubtypes = async (companyId, vehicleType) => {
  try {
    const subtypesCollection = collection(db, `Company/${companyId}/${vehicleType}`);
    const subtypesSnapshot = await getDocs(subtypesCollection);
    return subtypesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting vehicle subtypes: ", error);
    return [];
  }
};

// Drivers
export const getDrivers = async () => {
  try {
    const driversCollection = collection(db, 'Drivers');
    const driversSnapshot = await getDocs(driversCollection);
    return driversSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting drivers: ", error);
    return [];
  }
};

export const addDriver = async (driverData) => {
  try {
    const driverDoc = doc(db, 'Drivers', driverData.mobileNumber);
    const driverSnapshot = await getDoc(driverDoc);
    if (driverSnapshot.exists()) {
      throw new Error('Driver with this mobile number already exists');
    }
    await setDoc(driverDoc, driverData);
    return true;
  } catch (error) {
    console.error("Error adding driver: ", error);
    return false;
  }
};

export const updateDriver = async (driverId, driverData) => {
  try {
    const driverDoc = doc(db, 'Drivers', driverId);
    await updateDoc(driverDoc, driverData);
    return true;
  } catch (error) {
    console.error("Error updating driver: ", error);
    return false;
  }
};

export const deleteDriver = async (driverId) => {
  try {
    const driverDoc = doc(db, 'Drivers', driverId);
    await deleteDoc(driverDoc);
    return true;
  } catch (error) {
    console.error("Error deleting driver: ", error);
    return false;
  }
};

// Orders
export const getUserOrders = async (mobileNumber) => {
  try {
    // Get current orders
    const currentOrdersCollection = collection(db, `Orders/${mobileNumber}/CurrentOrder`);
    const currentOrdersSnapshot = await getDocs(currentOrdersCollection);
    const currentOrders = currentOrdersSnapshot.docs.map(doc => ({
      id: doc.id,
      status: 'current',
      ...doc.data()
    }));

    // Get previous orders
    const previousOrdersCollection = collection(db, `Orders/${mobileNumber}/PreviousOrder`);
    const previousOrdersSnapshot = await getDocs(previousOrdersCollection);
    const previousOrders = previousOrdersSnapshot.docs.map(doc => ({
      id: doc.id,
      status: 'previous',
      ...doc.data()
    }));

    return [...currentOrders, ...previousOrders];
  } catch (error) {
    console.error("Error getting user orders: ", error);
    return [];
  }
};

// Vehicles
export const getVehicles = async () => {
  try {
    const vehiclesCollection = collection(db, 'Vehicles');
    const vehiclesSnapshot = await getDocs(vehiclesCollection);
    const vehicles = [];

    for (const vehicleDoc of vehiclesSnapshot.docs) {
      const vehicleData = vehicleDoc.data();
      const companiesCollection = collection(db, `Vehicles/${vehicleDoc.id}/Companies`);
      const companiesSnapshot = await getDocs(companiesCollection);

      for (const companyDoc of companiesSnapshot.docs) {
        const companyData = companyDoc.data();
        const subtypesCollection = collection(db, `Vehicles/${vehicleDoc.id}/Companies/${companyDoc.id}/subtypes`);
        const subtypesSnapshot = await getDocs(subtypesCollection);

        for (const subtypeDoc of subtypesSnapshot.docs) {
          const subtypeData = subtypeDoc.data();
          vehicles.push({
            id: subtypeDoc.id,
            vehicleType: vehicleDoc.id,
            companyName: companyDoc.id,
            vehicleSubtype: subtypeDoc.id,
            ...subtypeData,
          });
        }
      }
    }

    return vehicles;
  } catch (error) {
    console.error("Error getting vehicles: ", error);
    return [];
  }
};

export const addVehicle = async (vehicleData) => {
  try {
    const vehicleDoc = doc(db, `Vehicles/${vehicleData.vehicleType}/Companies/${vehicleData.companyName}/subtypes/${vehicleData.vehicleSubtype}`);
    await setDoc(vehicleDoc, vehicleData);
    return true;
  } catch (error) {
    console.error("Error adding vehicle: ", error);
    return false;
  }
};

export const updateVehicle = async (vehicleId, vehicleData) => {
  try {
    const vehicleDoc = doc(db, `Vehicles/${vehicleData.vehicleType}/Companies/${vehicleData.companyName}/subtypes/${vehicleId}`);
    await updateDoc(vehicleDoc, vehicleData);
    return true;
  } catch (error) {
    console.error("Error updating vehicle: ", error);
    return false;
  }
};

export const deleteVehicle = async (vehicleId, vehicleData) => {
  try {
    const vehicleDoc = doc(db, `Vehicles/${vehicleData.vehicleType}/Companies/${vehicleData.companyName}/subtypes/${vehicleId}`);
    await deleteDoc(vehicleDoc);
    return true;
  } catch (error) {
    console.error("Error deleting vehicle: ", error);
    return false;
  }
};

// Users
export const getUsers = async () => {
  try {
    const usersCollection = collection(db, 'users');
    const usersSnapshot = await getDocs(usersCollection);
    return usersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting users: ", error);
    return [];
  }
};

export const updateUser = async (userId, userData) => {
  try {
    const userDoc = doc(db, 'users', userId);
    await updateDoc(userDoc, userData);
    return true;
  } catch (error) {
    console.error("Error updating user: ", error);
    return false;
  }
};

export const deleteUser = async (userId) => {
  try {
    const userDoc = doc(db, 'users', userId);
    await deleteDoc(userDoc);
    return true;
  } catch (error) {
    console.error("Error deleting user: ", error);
    return false;
  }
};