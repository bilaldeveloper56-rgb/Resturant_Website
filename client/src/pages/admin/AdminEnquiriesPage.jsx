import React, { useState, useEffect } from 'react';
import { 
  Inbox, 
  Search, 
  Trash2, 
  Eye, 
  Phone, 
  MessageSquare, 
  Calendar, 
  Utensils, 
  CheckCircle2, 
  Clock, 
  Filter 
} from 'lucide-react';
import { apiClient } from '../../api/client';
import { Modal } from '../../components/common/Modal';
import { useCart } from '../../context/CartContext';

export const AdminEnquiriesPage = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const { showToast } = useCart();

  const statuses = ['All', 'New', 'Contacted', 'Preparing', 'Completed', 'Closed'];

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const endpoint = statusFilter === 'All' ? '/enquiries' : `/enquiries?status=${statusFilter}`;
      const res = await apiClient.get(endpoint);
      if (res.success && res.data) {
        setEnquiries(res.data);
      }
    } catch (err) {
      console.warn('Failed to load enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await apiClient.put(`/enquiries/${id}/status`, { status: newStatus });
      if (res.success) {
        showToast(`Enquiry status updated to ${newStatus}`);
        fetchEnquiries();
        if (selectedEnquiry && (selectedEnquiry.id === id || selectedEnquiry._id === id)) {
          setSelectedEnquiry(res.data);
        }
      }
    } catch (err) {
      showToast(err.message || 'Status update failed', 'error');
    }
  };

  const handleDeleteEnquiry = async (id) => {
    try {
      const res = await apiClient.delete(`/enquiries/${id}`);
      if (res.success) {
        showToast('Enquiry deleted successfully.', 'info');
        setDeleteConfirmId(null);
        if (selectedEnquiry && (selectedEnquiry.id === id || selectedEnquiry._id === id)) {
          setSelectedEnquiry(null);
        }
        fetchEnquiries();
      }
    } catch (err) {
      showToast(err.message || 'Delete failed', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            Customer Orders & Enquiries
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Review incoming order enquiries, manage communication channels, and track statuses.
          </p>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {statuses.map(st => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
              statusFilter === st
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Enquiries Table */}
      <div className="bg-[#14151e] rounded-3xl border border-white/10 overflow-hidden shadow-xl">
        {loading ? (
          <div className="p-12 text-center text-xs text-zinc-400">Loading enquiries...</div>
        ) : enquiries.length === 0 ? (
          <div className="p-12 text-center text-xs text-zinc-400 space-y-2">
            <Inbox className="w-10 h-10 text-zinc-600 mx-auto" />
            <p>No enquiries found with status "{statusFilter}".</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#191b26] text-zinc-400 uppercase tracking-wider font-semibold border-b border-white/10">
                <tr>
                  <th className="py-3.5 px-6">Customer</th>
                  <th className="py-3.5 px-6">Phone / Contact</th>
                  <th className="py-3.5 px-6">Dishes Requested</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6">Submitted Date</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {enquiries.map((enq) => (
                  <tr key={enq.id || enq._id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-bold text-white text-sm">
                      {enq.customerName}
                    </td>

                    <td className="py-4 px-6 text-zinc-300">
                      <div className="font-mono text-zinc-200">{enq.phone}</div>
                      <span className="text-[10px] text-amber-400/90 uppercase tracking-wider font-semibold">
                        Via {enq.preferredContact}
                      </span>
                    </td>

                    <td className="py-4 px-6 text-zinc-300">
                      {enq.items?.length > 0 ? (
                        <div className="space-y-0.5">
                          {enq.items.slice(0, 2).map((it, idx) => (
                            <div key={idx} className="text-zinc-300 font-medium">
                              {it.quantity}x {it.name}
                            </div>
                          ))}
                          {enq.items.length > 2 && (
                            <span className="text-zinc-400 text-[10px]">
                              +{enq.items.length - 2} more item(s)
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-zinc-400 italic">No food items attached</span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      <select
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq.id || enq._id, e.target.value)}
                        className={`text-xs font-bold px-3 py-1 rounded-xl border focus:outline-none transition-colors cursor-pointer ${
                          enq.status === 'New'
                            ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                            : enq.status === 'Contacted'
                            ? 'bg-blue-950/80 text-blue-300 border-blue-500/40'
                            : enq.status === 'Preparing'
                            ? 'bg-orange-950/80 text-orange-300 border-orange-500/40'
                            : enq.status === 'Completed'
                            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-700'
                        }`}
                      >
                        <option value="New" className="bg-[#14151e] text-amber-300">New</option>
                        <option value="Contacted" className="bg-[#14151e] text-blue-300">Contacted</option>
                        <option value="Preparing" className="bg-[#14151e] text-orange-300">Preparing</option>
                        <option value="Completed" className="bg-[#14151e] text-emerald-300">Completed</option>
                        <option value="Closed" className="bg-[#14151e] text-zinc-400">Closed</option>
                      </select>
                    </td>

                    <td className="py-4 px-6 text-zinc-400 text-[11px]">
                      {new Date(enq.createdAt).toLocaleString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedEnquiry(enq)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                          title="View Enquiry Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(enq.id || enq._id)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-red-950/40 text-zinc-400 hover:text-red-400 transition-colors"
                          title="Delete Enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View Enquiry Details Modal */}
      <Modal
        isOpen={!!selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        title={`Enquiry from ${selectedEnquiry?.customerName || 'Customer'}`}
        maxWidth="max-w-xl"
      >
        {selectedEnquiry && (
          <div className="space-y-6">
            {/* Customer Summary */}
            <div className="grid grid-cols-2 gap-4 bg-[#1b1c28] p-4 rounded-2xl border border-white/10 text-xs">
              <div>
                <span className="text-zinc-400 block">Customer Name</span>
                <span className="text-white font-bold text-sm">{selectedEnquiry.customerName}</span>
              </div>
              <div>
                <span className="text-zinc-400 block">Phone Number</span>
                <span className="text-amber-300 font-mono font-bold text-sm">{selectedEnquiry.phone}</span>
              </div>
              <div>
                <span className="text-zinc-400 block">Preferred Channel</span>
                <span className="text-white font-medium">{selectedEnquiry.preferredContact}</span>
              </div>
              <div>
                <span className="text-zinc-400 block">Current Status</span>
                <span className="text-amber-400 font-bold">{selectedEnquiry.status}</span>
              </div>
            </div>

            {/* Requested Food Items */}
            <div>
              <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                Requested Food Items
              </h4>
              {selectedEnquiry.items?.length > 0 ? (
                <div className="bg-[#1b1c28] rounded-2xl border border-white/10 p-3 divide-y divide-white/5 text-xs">
                  {selectedEnquiry.items.map((it, idx) => (
                    <div key={idx} className="py-2 flex items-center justify-between">
                      <span className="font-semibold text-white">
                        {it.quantity}x {it.name}
                      </span>
                      <span className="text-amber-300 font-medium">
                        {it.price || "Price to be confirmed"}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-zinc-400 italic">No specific food items attached.</p>
              )}
            </div>

            {/* Customer Message */}
            {selectedEnquiry.message && (
              <div>
                <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                  Customer Message / Notes
                </h4>
                <div className="bg-[#1b1c28] p-3.5 rounded-2xl border border-white/10 text-xs text-zinc-300 leading-relaxed">
                  {selectedEnquiry.message}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-[11px] text-zinc-400">
                Submitted on: {new Date(selectedEnquiry.createdAt).toLocaleString()}
              </span>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Enquiry"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-zinc-300">
            Are you sure you want to permanently delete this customer enquiry?
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setDeleteConfirmId(null)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300"
            >
              Cancel
            </button>
            <button
              onClick={() => handleDeleteEnquiry(deleteConfirmId)}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
            >
              Delete Enquiry
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
