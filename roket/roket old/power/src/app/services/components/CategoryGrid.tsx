// "use client";

// import React, { useState, useEffect } from "react";
// import { FaWrench, FaBroom, FaLightbulb, FaCut, FaArrowRight, FaUser, FaCalendar, FaClock, FaMapMarkerAlt, FaFileAlt, FaRupeeSign, FaCreditCard, FaCheckCircle, FaBriefcase } from 'react-icons/fa';

// // =============================================================================
// // SECTION 1: DATA & UTILITIES
// // =============================================================================

// // Static data for providers (in a real app, fetch from API)
// const providersData = {
//   plumber: [
//     { id: 1, name: 'Raju Plumber', rating: 4.8, price: 50 },
//     { id: 2, name: 'Amit Plumbing', rating: 4.5, price: 45 },
//     { id: 3, name: 'Sanjay Works', rating: 4.9, price: 55 }
//   ],
//   'home-cleaning': [
//     { id: 4, name: 'Meena Cleaners', rating: 4.7, price: 75 },
//     { id: 5, name: 'Rita Home', rating: 4.6, price: 65 },
//     { id: 6, name: 'Sunita Service', rating: 4.9, price: 80 }
//   ],
//   electrician: [
//     { id: 7, name: 'Govind Electrician', rating: 4.8, price: 60 },
//     { id: 8, name: 'Ravi Wiring', rating: 4.4, price: 55 },
//     { id: 9, name: 'Kiran Lights', rating: 4.7, price: 65 }
//   ],
//   salon: [
//     { id: 10, name: 'Lakshmi Salon', rating: 4.9, price: 30 },
//     { id: 11, name: 'Rohit Hair', rating: 4.6, price: 25 },
//     { id: 12, name: 'Priya Beauty', rating: 4.8, price: 35 }
//   ]
// };

// // Static categories data (in a real app, fetch from API)
// const categories = [
//   {
//     id: "1",
//     name: "Plumber",
//     icon: "wrench",
//     description: "Water line and plumbing services.",
//     providerCount: 50,
//     averagePrice: "$50",
//     serviceKey: "plumber"
//   },
//   {
//     id: "2",
//     name: "Home Cleaning",
//     icon: "broom",
//     description: "Professional home cleaning services.",
//     providerCount: 120,
//     averagePrice: "$75",
//     serviceKey: "home-cleaning"
//   },
//   {
//     id: "3",
//     name: "Electrician",
//     icon: "lightbulb",
//     description: "Electrical work and maintenance.",
//     providerCount: 80,
//     averagePrice: "$60",
//     serviceKey: "electrician"
//   },
//   {
//     id: "4",
//     name: "Salon",
//     icon: "cut",
//     description: "Beauty and haircut services.",
//     providerCount: 200,
//     averagePrice: "$30",
//     serviceKey: "salon"
//   },
// ];

// // Utility: Generate slug for URLs
// const generateSlug = (name) => {
//   return name
//     .toLowerCase()
//     .replace(/[^a-z0-9]/g, "-")
//     .replace(/-+/g, "-")
//     .replace(/^-|-$/g, "");
// };

// // Utility: Get icon component based on name
// const getIcon = (iconName) => {
//   const iconMap = {
//     wrench: FaWrench,
//     broom: FaBroom,
//     lightbulb: FaLightbulb,
//     cut: FaCut,
//   };
//   return iconMap[iconName] || FaWrench;
// };

// // =============================================================================
// // SECTION 2: SUB-COMPONENTS
// // =============================================================================

// // Sub-component: Category Card
// const CategoryCard = ({ category, onSelect }) => {
//   const IconComponent = getIcon(category.icon);
//   return (
//     <div
//       onClick={() => onSelect(category)}
//       className="group border border-gray-200 bg-white rounded-xl p-6 shadow-sm hover:shadow-lg cursor-pointer transition-all duration-300"
//     >
//       <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
//         <IconComponent className="w-8 h-8 text-blue-500" />
//       </div>
//       <h3 className="text-xl font-semibold mb-2 text-gray-900">{category.name}</h3>
//       <p className="text-sm text-gray-500 mb-4 line-clamp-2">
//         {category.description}
//       </p>
//       <div className="text-sm mb-4">
//         <div className="flex justify-between mb-1">
//           <span className="text-gray-600">Providers:</span>
//           <span className="font-medium text-gray-900">{category.providerCount}</span>
//         </div>
//         <div className="flex justify-between">
//           <span className="text-gray-600">Starting at:</span>
//           <span className="font-medium text-blue-500">{category.averagePrice}</span>
//         </div>
//       </div>
//       <div className="flex justify-end">
//         <FaArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
//       </div>
//     </div>
//   );
// };

// // Sub-component: Stepper Navigation
// const Stepper = ({ currentStep }) => {
//   const steps = ['Service Details', 'Select Provider', 'Schedule & Details', 'Payment', 'Confirmation'];
//   return (
//     <div className="flex justify-between items-center mb-8">
//       {steps.map((label, index) => (
//         <React.Fragment key={index}>
//           <div className={`flex flex-col items-center min-w-0 flex-1`}>
//             <div
//               className={`
//                 w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 mx-auto mb-2
//                 ${index < currentStep ? 'bg-green-500 text-white border-green-500' : index + 1 === currentStep ? 'bg-blue-500 text-white border-blue-500' : 'bg-gray-100 text-gray-500 border-gray-300'}
//               `}
//             >
//               {index + 1}
//             </div>
//             <span className={`text-xs ${index < currentStep ? 'text-green-500' : index + 1 === currentStep ? 'text-blue-500' : 'text-gray-400'}`}>
//               {label}
//             </span>
//           </div>
//           {index < steps.length - 1 && (
//             <div
//               className={`
//                 flex-1 h-1 mx-4 rounded-full
//                 ${index < currentStep - 1 ? 'bg-green-500' : 'bg-gray-300'}
//               `}
//             />
//           )}
//         </React.Fragment>
//       ))}
//     </div>
//   );
// };

// // Sub-component: Step 1 - Service Details
// const Step1 = ({ description, onDescriptionChange, address, onAddressChange, onNext }) => (
//   <div className="bg-white rounded-xl p-6 shadow-sm">
//     <h2 className="text-2xl font-bold mb-4 text-gray-900">Tell Us What You Need</h2>
//     <textarea
//       value={description}
//       onChange={(e) => onDescriptionChange(e.target.value)}
//       placeholder="e.g., Fix water leakage"
//       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
//       rows={4}
//     />
//     <input
//       type="text"
//       value={address}
//       onChange={(e) => onAddressChange(e.target.value)}
//       placeholder="Enter your address"
//       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
//     />
//     <div className="text-center">
//       <button
//         onClick={onNext}
//         className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
//       >
//         Next
//       </button>
//     </div>
//   </div>
// );

// // Sub-component: Step 2 - Select Provider
// const Step2 = ({ providers, selectedProvider, onProviderSelect, onNext }) => (
//   <div className="bg-white rounded-xl p-6 shadow-sm">
//     <h2 className="text-2xl font-bold mb-4 text-gray-900">Choose Your Professional</h2>
//     <ul className="space-y-3">
//       {providers?.map((provider) => (
//         <li
//           key={provider.id}
//           onClick={() => onProviderSelect(provider)}
//           className={`p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors ${
//             selectedProvider?.id === provider.id ? 'bg-blue-50 border-blue-300' : ''
//           }`}
//         >
//           <div className="flex items-center">
//             <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4">
//               {provider.name.charAt(0)}
//             </div>
//             <div>
//               <h4 className="font-semibold text-gray-900">{provider.name}</h4>
//               <p className="text-sm text-gray-600">Rating: {provider.rating} ⭐ | Price: ${provider.price}</p>
//             </div>
//           </div>
//         </li>
//       )) || <p className="text-gray-500">No providers available.</p>}
//     </ul>
//     <div className="text-center mt-6">
//       <button
//         onClick={onNext}
//         disabled={!selectedProvider}
//         className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         Next
//       </button>
//     </div>
//   </div>
// );

// // Sub-component: Step 3 - Schedule & Details
// const Step3 = ({ date, onDateChange, time, onTimeChange, notes, onNotesChange, onNext }) => (
//   <div className="bg-white rounded-xl p-6 shadow-sm">
//     <h2 className="text-2xl font-bold mb-4 text-gray-900">Pick Date and Time</h2>
//     <input
//       type="date"
//       value={date}
//       onChange={(e) => onDateChange(e.target.value)}
//       min={(() => {
//         const d = new Date();
//         d.setDate(d.getDate() + 1);
//         return d.toISOString().split('T')[0];
//       })()}
//       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
//     />
//     <select
//       value={time}
//       onChange={(e) => onTimeChange(e.target.value)}
//       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
//     >
//       <option>10:00 AM</option>
//       <option>11:00 AM</option>
//       <option>2:00 PM</option>
//       <option>4:00 PM</option>
//     </select>
//     <textarea
//       value={notes}
//       onChange={(e) => onNotesChange(e.target.value)}
//       placeholder="Any special requirements"
//       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
//       rows={2}
//     />
//     <div className="text-center">
//       <button
//         onClick={onNext}
//         className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
//       >
//         Next
//       </button>
//     </div>
//   </div>
// );

// // Sub-component: Step 4 - Payment
// const Step4 = ({ selectedProvider, paymentMethod, onPaymentMethodChange, onNext }) => (
//   <div className="bg-white rounded-xl p-6 shadow-sm">
//     <h2 className="text-2xl font-bold mb-4 text-gray-900">Select Payment Method</h2>
//     <div className="bg-blue-50 p-4 rounded-lg mb-6 text-center">
//       <h3 className="font-semibold text-gray-900 mb-1">Total Amount: ${selectedProvider?.price || 0}</h3>
//       <p className="text-sm text-gray-600">You can pay after service completion</p>
//     </div>
//     <div className="space-y-3 mb-6">
//       {[
//         { value: 'online', label: 'Online (Card/UPI)' },
//         { value: 'offline', label: 'Offline (Cash)' },
//         { value: 'cod', label: 'Pay After Work (COD)' }
//       ].map((method) => (
//         <label key={method.value} className="flex items-center cursor-pointer p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
//           <input
//             type="radio"
//             value={method.value}
//             checked={paymentMethod === method.value}
//             onChange={(e) => onPaymentMethodChange(e.target.value)}
//             className="mr-3"
//           />
//           <span>{method.label}</span>
//         </label>
//       ))}
//     </div>
//     {paymentMethod === 'online' && (
//       <div className="space-y-3 mb-6">
//         <input placeholder="Card Number" className="w-full p-3 border rounded-lg" />
//         <div className="grid grid-cols-2 gap-3">
//           <input placeholder="MM/YY" className="p-3 border rounded-lg" />
//           <input placeholder="CVV" className="p-3 border rounded-lg" />
//         </div>
//       </div>
//     )}
//     {paymentMethod === 'offline' && (
//       <div className="bg-yellow-50 p-4 rounded-lg mb-6">
//         <p className="text-yellow-800">Pay in cash during service</p>
//       </div>
//     )}
//     {paymentMethod === 'cod' && (
//       <div className="bg-yellow-50 p-4 rounded-lg mb-6">
//         <p className="text-yellow-800">Pay after work completion via cash/UPI</p>
//       </div>
//     )}
//     <div className="text-center">
//       <button
//         onClick={onNext}
//         className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
//       >
//         Proceed
//       </button>
//     </div>
//   </div>
// );

// // Sub-component: Step 5 - Confirmation
// const Step5 = ({ selectedCategory, selectedProvider, date, time, address, description, paymentMethod, onReset }) => (
//   <div className="bg-white rounded-xl p-6 shadow-sm text-center">
//     <FaCheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
//     <h2 className="text-2xl font-bold mb-4 text-gray-900">Booking Complete!</h2>
//     <p className="text-gray-600 mb-8">Your service is booked. Stay in touch with your provider.</p>
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//       <div className="bg-gray-50 p-4 rounded-lg">
//         <h3 className="font-semibold mb-3 text-gray-900 flex items-center"><FaBriefcase className="mr-2" />Service Details</h3>
//         <p><strong>Service:</strong> {selectedCategory?.name}</p>
//         <p><strong>Provider:</strong> {selectedProvider?.name}</p>
//         <p><strong>Date:</strong> {date}</p>
//         <p><strong>Time:</strong> {time}</p>
//       </div>
//       <div className="bg-gray-50 p-4 rounded-lg">
//         <h3 className="font-semibold mb-3 text-gray-900 flex items-center"><FaMapMarkerAlt className="mr-2" />More Details</h3>
//         <p><strong>Address:</strong> {address}</p>
//         <p><strong>Description:</strong> {description}</p>
//         <p><strong>Total:</strong> ${selectedProvider?.price || 0}</p>
//         <p><strong>Payment Method:</strong> {paymentMethod.toUpperCase()}</p>
//       </div>
//     </div>
//     <button
//       onClick={onReset}
//       className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
//     >
//       New Booking
//     </button>
//   </div>
// );

// // =============================================================================
// // SECTION 3: MAIN COMPONENT
// // =============================================================================

// export default function ServiceBooking() {
//   // State Management
//   const [currentView, setCurrentView] = useState('grid'); // 'grid' or 'stepper'
//   const [currentStep, setCurrentStep] = useState(1);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedServiceKey, setSelectedServiceKey] = useState('');
//   const [description, setDescription] = useState('');
//   const [address, setAddress] = useState('');
//   const [selectedProvider, setSelectedProvider] = useState(null);
//   const [date, setDate] = useState(() => {
//     const d = new Date();
//     d.setDate(d.getDate() + 1);
//     return d.toISOString().split('T')[0];
//   });
//   const [time, setTime] = useState('10:00 AM');
//   const [notes, setNotes] = useState('');
//   const [paymentMethod, setPaymentMethod] = useState('online');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filtered, setFiltered] = useState(categories);

//   // Handlers
//   const handleSelectCategory = (cat) => {
//     setSelectedCategory(cat);
//     setSelectedServiceKey(cat.serviceKey);
//     setCurrentView('stepper');
//     setCurrentStep(1);
//   };

//   const nextStep = () => {
//     setCurrentStep(prev => prev + 1);
//   };

//   const resetForm = () => {
//     setCurrentView('grid');
//     setCurrentStep(1);
//     setSelectedCategory(null);
//     setSelectedServiceKey('');
//     setDescription('');
//     setAddress('');
//     setSelectedProvider(null);
//     const tomorrow = new Date();
//     tomorrow.setDate(tomorrow.getDate() + 1);
//     setDate(tomorrow.toISOString().split('T')[0]);
//     setTime('10:00 AM');
//     setNotes('');
//     setPaymentMethod('online');
//     setSearchTerm('');
//     setFiltered(categories);
//   };

//   // Effects
//   useEffect(() => {
//     const results = categories.filter(cat =>
//       cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       cat.description.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFiltered(results);
//   }, [searchTerm]);

//   // Render: Category Grid View
//   if (currentView === 'grid') {
//     return (
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-8">
//             <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Popular Service Categories</h2>
//             <p className="text-lg text-gray-500 max-w-2xl mx-auto mt-4">
//               Explore our most requested services from verified professionals.
//             </p>
//           </div>
//           <div className="max-w-md mx-auto mb-10">
//             <input
//               type="text"
//               placeholder="Search categories..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm"
//             />
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {filtered.length === 0 ? (
//               <div className="col-span-full text-center text-gray-500 py-8">
//                 No categories found.
//               </div>
//             ) : (
//               filtered.map((cat) => (
//                 <CategoryCard key={cat.id} category={cat} onSelect={handleSelectCategory} />
//               ))
//             )}
//           </div>
//         </div>
//       </section>
//     );
//   }

//   // Render: Stepper Views
//   return (
//     <section className="py-8 bg-gray-50 min-h-screen">
//       <div className="max-w-2xl mx-auto px-4">
//         <Stepper currentStep={currentStep} />
//         {currentStep === 1 && (
//           <Step1
//             description={description}
//             onDescriptionChange={setDescription}
//             address={address}
//             onAddressChange={setAddress}
//             onNext={nextStep}
//           />
//         )}
//         {currentStep === 2 && (
//           <Step2
//             providers={providersData[selectedServiceKey]}
//             selectedProvider={selectedProvider}
//             onProviderSelect={setSelectedProvider}
//             onNext={nextStep}
//           />
//         )}
//         {currentStep === 3 && (
//           <Step3
//             date={date}
//             onDateChange={setDate}
//             time={time}
//             onTimeChange={setTime}
//             notes={notes}
//             onNotesChange={setNotes}
//             onNext={nextStep}
//           />
//         )}
//         {currentStep === 4 && (
//           <Step4
//             selectedProvider={selectedProvider}
//             paymentMethod={paymentMethod}
//             onPaymentMethodChange={setPaymentMethod}
//             onNext={nextStep}
//           />
//         )}
//         {currentStep === 5 && (
//           <Step5
//             selectedCategory={selectedCategory}
//             selectedProvider={selectedProvider}
//             date={date}
//             time={time}
//             address={address}
//             description={description}
//             paymentMethod={paymentMethod}
//             onReset={resetForm}
//           />
//         )}
//       </div>
//     </section>
//   );
// }