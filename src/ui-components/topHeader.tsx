import SelectedDomain from '../ui-components/selectedDomain';
import TimeComponent from '../ui-components/selectedTime';

export default function TopHeader({ withTime = false }: { withTime?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row justify-end items-stretch sm:items-center w-full gap-2 sm:gap-0">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
        <SelectedDomain />
        <TimeComponent withTime={withTime} />
      </div>
    </div>

  );
};


