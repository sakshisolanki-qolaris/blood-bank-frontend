import { useState, useContext, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { Search, LogOut, Droplet, Users, MapPin, Calendar } from 'lucide-react';

const SearchDashboard = () => {
  const { logout } = useContext(AuthContext);
  const [searchParams, setSearchParams] = useState({
    bloodGroup: '',
    city: '',
    minAge: '',
    maxAge: ''
  });
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  };

  const fetchDonors = useCallback(async (params = {}) => {
    setLoading(true);
    setError('');
    try {
      const query = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v !== '')
      );
      const response = await api.get('/search', { params: query });
      setResults(response.data.donors);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching donors');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDonors();
  }, [fetchDonors]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchParams.minAge && searchParams.maxAge) {
      if (Number(searchParams.minAge) > Number(searchParams.maxAge)) {
        setError('Minimum age cannot be greater than maximum age.');
        return;
      }
    }
    fetchDonors(searchParams);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-8">
      
      {/* Top Navigation */}
      <header className="flex justify-between items-center mb-8 bg-white p-4 sm:px-8 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="flex items-center gap-3 text-rose-600 text-xl sm:text-2xl font-bold m-0">
          <Droplet size={28} className="fill-current" />
          e-Blood Bank Admin
        </h1>
        <button 
          className="flex items-center gap-2 bg-transparent border border-slate-200 px-4 py-2 rounded-lg cursor-pointer font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all"
          onClick={logout}
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </header>

      {/* Search Filters Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 mb-8">
        <h2 className="text-slate-900 text-xl font-semibold mb-6">Find Donors</h2>
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          
          <div className="flex flex-col gap-1.5">
            {/* Added htmlFor attribute */}
            <label htmlFor="bloodGroup" className="text-sm font-semibold text-slate-500">Blood Group *</label>
            <select 
              id="bloodGroup" /* Added matching id */
              name="bloodGroup" 
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 transition-all"
              value={searchParams.bloodGroup} 
              onChange={handleInputChange} 
            >
              <option value="">Select Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>
          
          <div className="flex flex-col gap-1.5">
            {/* Added htmlFor attribute */}
            <label htmlFor="city" className="text-sm font-semibold text-slate-500">City / Location</label>
            <input 
              id="city" /* Added matching id */
              name="city" 
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 transition-all"
              placeholder="e.g. Raipur" 
              value={searchParams.city} 
              onChange={handleInputChange} 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            {/* Added htmlFor attribute */}
            <label htmlFor="minAge" className="text-sm font-semibold text-slate-500">Minimum Age</label>
            <input 
              id="minAge" /* Added matching id */
              name="minAge" 
              type="number" 
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 transition-all"
              placeholder="Min 18" 
              value={searchParams.minAge} 
              onChange={handleInputChange} 
              min="18"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            {/* Added htmlFor attribute */}
            <label htmlFor="maxAge" className="text-sm font-semibold text-slate-500">Maximum Age</label>
            <input 
              id="maxAge" /* Added matching id */
              name="maxAge" 
              type="number" 
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 transition-all"
              placeholder="Max 60" 
              value={searchParams.maxAge} 
              onChange={handleInputChange} 
              max="60" 
            />
          </div>
          
          <button 
            type="submit" 
            className="bg-rose-600 hover:bg-rose-700 text-white border-none px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 h-[46px] transition-colors disabled:opacity-70"
            disabled={loading}
          >
            <Search size={18} />
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
        {error && <p className="text-rose-600 mt-4 font-semibold">{error}</p>}
      </div>

      {/* Results Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100">
        <h2 className="text-slate-900 text-xl font-semibold mb-6">Search Results ({results.length})</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="bg-slate-50 p-4 font-semibold text-slate-500 border-b-2 border-slate-200 whitespace-nowrap rounded-tl-lg">Donor Name</th>
                <th className="bg-slate-50 p-4 font-semibold text-slate-500 border-b-2 border-slate-200 whitespace-nowrap">Group</th>
                <th className="bg-slate-50 p-4 font-semibold text-slate-500 border-b-2 border-slate-200 whitespace-nowrap">Contact Number</th>
                <th className="bg-slate-50 p-4 font-semibold text-slate-500 border-b-2 border-slate-200 whitespace-nowrap">Date of Birth</th>
                <th className="bg-slate-50 p-4 font-semibold text-slate-500 border-b-2 border-slate-200 whitespace-nowrap">Current Address</th>
                <th className="bg-slate-50 p-4 font-semibold text-slate-500 border-b-2 border-slate-200 whitespace-nowrap rounded-tr-lg">Permanent Address</th>
              </tr>
            </thead>
            <tbody>
              {results.length > 0 ? (
                results.map(donor => (
                  <tr key={donor.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 border-b border-slate-100 align-middle">
                      <div className="flex items-center gap-2 font-medium text-slate-900">
                        <Users size={16} className="text-slate-400" />
                        {donor.name}
                      </div>
                    </td>
                    <td className="p-4 border-b border-slate-100 align-middle">
                      <span className="inline-flex items-center justify-center bg-rose-100 text-rose-700 px-3 py-1 rounded-full font-bold text-sm min-w-[45px]">
                        {donor.bloodGroup}
                      </span>
                    </td>
                    <td className="p-4 border-b border-slate-100 align-middle text-slate-700">{donor.mobileNumber}</td>
                    <td className="p-4 border-b border-slate-100 align-middle text-slate-700">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-slate-400" />
                        {donor.dateOfBirth}
                      </div>
                    </td>
                    <td className="p-4 border-b border-slate-100 align-middle text-slate-700">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-slate-400 shrink-0" />
                        {donor.currentAddress}
                      </div>
                    </td>
                    <td className="p-4 border-b border-slate-100 align-middle text-slate-700">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-slate-400 shrink-0" />
                        {donor.permanentAddress}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-8 text-center border-b border-slate-100">
                    <div className="flex flex-col items-center gap-4 text-slate-500">
                      <Droplet size={48} className="text-slate-200" />
                      <p>No donors found. Try adjusting your search filters above.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default SearchDashboard;