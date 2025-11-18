import SelectedDomain from '../ui-components/selectedDomain';
import TimeComponent from '../ui-components/selectedTime';

export default function TopHeader({ withTime = false }: { withTime?: boolean }) {
  return (
    <div className="flex justify-end items-center w-full">
      <div className="flex items-center gap-4">
        <SelectedDomain />
        <TimeComponent withTime={withTime} />
      </div>
    </div>

  );
};



