import React, { useState } from 'react';
import { TransporterContact } from '../types';
import { Truck, Phone, CheckCircle, MapPin, X, ShieldCheck, Clock } from 'lucide-react';
import { Language, TRANSLATIONS } from '../utils/translations';

interface TransporterModalProps {
  isOpen: boolean;
  onClose: () => void;
  transporters: TransporterContact[];
  currentLang: Language;
  wasteType: string;
  quantityTons: number;
  selectedFacilityName?: string;
}

export const TransporterModal: React.FC<TransporterModalProps> = ({
  isOpen,
  onClose,
  transporters,
  currentLang,
  wasteType,
  quantityTons,
  selectedFacilityName
}) => {
  const [calledId, setCalledId] = useState<string | null>(null);
  const t = TRANSLATIONS[currentLang];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-xl max-w-xl w-full p-4 sm:p-5 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          id="close-transporter-modal"
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-2.5 mb-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">{t.transporterTitle}</h3>
            <p className="text-[11px] text-slate-500">{t.transporterSubtitle}</p>
          </div>
        </div>

        {/* Load Details Context */}
        <div className="bg-emerald-50 rounded-lg p-2.5 border border-emerald-200 mb-3 text-xs flex flex-wrap items-center justify-between gap-2 text-emerald-900">
          <div>
            <span className="font-semibold uppercase tracking-wider text-[10px] text-emerald-700">Cargo:</span>{' '}
            <span className="font-bold">{quantityTons} Tons of {wasteType}</span>
          </div>
          {selectedFacilityName && (
            <div>
              <span className="font-semibold uppercase tracking-wider text-[10px] text-emerald-700">Destination:</span>{' '}
              <span className="font-bold">{selectedFacilityName}</span>
            </div>
          )}
        </div>

        {/* Transporters List */}
        <div className="space-y-2.5">
          {transporters.map((trans) => (
            <div
              key={trans.id}
              className="p-3 rounded-lg border border-slate-200 hover:border-emerald-500 bg-slate-50/50 hover:bg-white transition-all shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{trans.name}</h4>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <ShieldCheck className="w-2.5 h-2.5 mr-0.5" /> Verified
                    </span>
                  </div>
                  <div className="flex items-center text-xs text-slate-500 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400 mr-1" />
                    <span>{trans.location}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-black text-slate-900">₹{trans.ratePerKmTon}/km/t</div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase">Standard rate</div>
                </div>
              </div>

              <div className="mt-2 pt-1.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
                <div className="flex items-center space-x-1">
                  <Truck className="w-3 h-3 text-slate-400" />
                  <span className="font-semibold text-[11px]">{trans.vehicleType}</span>
                  <span className="text-slate-400 text-[11px]">({trans.capacityTons}t capacity)</span>
                </div>

                <div className="flex items-center space-x-2">
                  {calledId === trans.id ? (
                    <div className="flex items-center space-x-1 text-emerald-800 font-bold bg-emerald-100 px-2.5 py-1 rounded text-xs border border-emerald-200">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Connected ({trans.phone})</span>
                    </div>
                  ) : (
                    <button
                      id={`call-transporter-${trans.id}`}
                      type="button"
                      onClick={() => setCalledId(trans.id)}
                      className="flex items-center space-x-1 bg-emerald-800 hover:bg-emerald-900 text-white px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-sm transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{t.callNowBtn} ({trans.phone})</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-3.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 text-[11px] flex items-start space-x-2">
          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
          <span>
            Transporters operate direct farm-gate loading. Rates include loading and tractor trolley tie-downs. Payment is settled directly upon mill weighbridge slip issuance.
          </span>
        </div>
      </div>
    </div>
  );
};
