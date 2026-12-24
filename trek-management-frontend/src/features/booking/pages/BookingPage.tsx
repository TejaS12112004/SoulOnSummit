import { useState } from 'react';
import { Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useTrekDetail } from '@/hooks/useTrekDetail';
import { useCreateBooking } from '../api/mutations';
import { ROUTES } from '@/constants/routes';
import type { ParticipantResponseDto } from '@/types/api';

import { BookingHeader } from '../components/BookingHeader';
import { BookingStep1 } from '../components/BookingStep1';
import { BookingStep2 } from '../components/BookingStep2';
import { BookingStep3 } from '../components/BookingStep3';
import { BookingStep4 } from '../components/BookingStep4';
import { BookingStep5 } from '../components/BookingStep5';
import { OrderSummary } from '../components/OrderSummary';

const defaultParticipant = (): ParticipantResponseDto => ({
  fullName: '',
  age: 20,
  gender: 'MALE',
  phone: '',
  email: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
});

export function BookingPage() {
  const { trekId } = useParams<{ trekId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { data: trek, isLoading } = useTrekDetail(trekId ?? '');
  const createBooking = useCreateBooking();

  const [currentStep, setCurrentStep] = useState(1);
  
  const initialBatchId = searchParams.get('batch');
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(initialBatchId);
  const [travellers, setTravellers] = useState(1);
  
  const [participants, setParticipants] = useState<ParticipantResponseDto[]>([defaultParticipant()]);

  const handleSetTravellers = (count: number) => {
    setTravellers(count);
    setParticipants(prev => {
      const newArr = [...prev];
      if (count > prev.length) {
        for (let i = prev.length; i < count; i++) {
          newArr.push(defaultParticipant());
        }
      } else if (count < prev.length) {
        newArr.splice(count);
      }
      return newArr;
    });
  };

  const handleUpdateParticipant = (index: number, field: string, value: string | number) => {
    setParticipants(prev => {
      const newArr = [...prev];
      newArr[index] = { ...newArr[index], [field]: value };
      return newArr;
    });
  };

  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);

  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-foreground">Loading trek details...</div>;
  }

  // Keep showing a trek that already loaded, even if a background refresh fails mid-booking
  if (!trek) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4 px-4 text-center text-foreground">
        <p>This trek is not open for booking right now.</p>
        <Link to={ROUTES.TREKS} className="font-semibold text-primary underline">See other treks</Link>
      </div>
    );
  }

  const selectedDeparture = trek.departures?.find(d => d.id === selectedBatchId);
  // The server only lists batches whose registration is still open
  const seatsLeft = selectedDeparture && !selectedDeparture.soldOut ? selectedDeparture.availableSeats : 0;
  const batchNotice = !selectedBatchId || seatsLeft > 0
    ? null
    : selectedDeparture
      ? 'This batch is full. Please choose another date.'
      : 'Registration for this batch is closed. Please choose another date.';

  const handleSelectBatch = (id: string) => {
    setSelectedBatchId(id);
    const seats = trek.departures?.find(d => d.id === id)?.availableSeats ?? 0;
    if (travellers > seats) handleSetTravellers(Math.max(1, seats));
  };

  const basePricePerPerson = selectedDeparture?.price ?? trek.lowestPrice ?? 0;
  const discountPerPerson = selectedDeparture?.discountPrice 
    ? basePricePerPerson - selectedDeparture.discountPrice 
    : 0;
  
  const totalPrice = (basePricePerPerson - discountPerPerson) * travellers;

  const handleContinue = () => {
    if (currentStep < 5) setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
    else navigate(-1);
  };

  const handleCreateBooking = async () => {
    if (!selectedBatchId) return;
    try {
      const res = await createBooking.mutateAsync({
        departureId: selectedBatchId,
        // One emergency contact is collected per booking, so it applies to every traveller
        participants: participants.map(p => ({
          ...p,
          emergencyContactName: participants[0].emergencyContactName,
          emergencyContactPhone: participants[0].emergencyContactPhone,
        })),
      });
      setConfirmedBookingId(res.bookingId);
      return res;
    } catch (e) {
      console.error("Booking failed", e);
      throw e;
    }
  };

  const orderSummaryTrek = {
    title: trek.title,
    image: trek.coverImageUrl,
    basePrice: basePricePerPerson,
    discount: discountPerPerson
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Green Hero Section */}
      <BookingHeader currentStep={currentStep} trekTitle={trek.title} />

      {/* Main Content Area */}
      <div className="flex-1 pt-8 pb-16 px-4">
        <div className="max-w-[1020px] mx-auto flex flex-col lg:flex-row gap-6 items-start justify-center">

          {/* Left – Booking Step */}
          <div className="w-full lg:flex-1 lg:min-w-0 lg:max-w-[620px]">
            {currentStep === 1 && (
              <BookingStep1
                departures={trek.departures}
                selectedBatchId={selectedBatchId}
                setSelectedBatchId={handleSelectBatch}
                travellers={travellers}
                seatsLeft={seatsLeft}
                notice={batchNotice}
                setTravellers={handleSetTravellers}
                onContinue={handleContinue}
                onBack={handleBack}
              />
            )}
            {currentStep === 2 && (
              <BookingStep2 
                participants={participants}
                updateParticipant={handleUpdateParticipant}
                onContinue={handleContinue}
                onBack={handleBack}
              />
            )}
            {currentStep === 3 && (
              <BookingStep3 
                primaryParticipant={participants[0]}
                updatePrimaryParticipant={(field: string, value: string) => handleUpdateParticipant(0, field, value)}
                onContinue={handleContinue}
                onBack={handleBack}
              />
            )}
            {currentStep === 4 && (
              <BookingStep4 
                totalPrice={totalPrice}
                onCreateBooking={handleCreateBooking}
                isPending={createBooking.isPending}
                onSuccess={() => setCurrentStep(5)}
                onBack={handleBack}
              />
            )}
            {currentStep === 5 && (
              <BookingStep5 
                trekTitle={trek.title}
                amountPaid={totalPrice}
                travellers={travellers}
                bookingId={confirmedBookingId ?? ''}
              />
            )}
          </div>

          {/* Right – Order Summary */}
          <div className="w-full lg:w-[320px] lg:shrink-0">
            <OrderSummary trek={orderSummaryTrek} travellers={travellers} selectedBatchId={selectedBatchId} />
          </div>
        </div>
      </div>
    </div>
  );
}
