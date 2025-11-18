import { Card, Modal, Typography } from 'antd';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Title as ChartTitle,
  Legend,
  LinearScale,
  Tooltip
} from 'chart.js';
import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { useTheme } from '../../context/ThemeContext';
import { fetchServer2 } from '../../fetchServer';
import { roundNumberToHumanReadable } from '../../helper/utils';
import CloseIcon from '../../ui-components/Button/CloseIcon';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ChartTitle,
  Tooltip,
  Legend
);

const { Title } = Typography;

interface FunnelViewerModalProps {
  funnel: any;
  onClose: () => void;
}

export default function FunnelViewerModal({ funnel, onClose }: FunnelViewerModalProps) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const { darkMode } = useTheme();

  useEffect(() => {
    const fetchFunnelData = async () => {
      setLoading(true);
      const response = await fetchServer2('/api/funnel/one', {
        _id: funnel._id
      });

      setLoading(false);
      if (response.error) return;

      // Transform data for chart
      const chartData = response.funnel.map((step: any, index: number) => ({
        step: `${step.type} : ${step.displayName}`,
        users: step.count || 0
      }));

      setData(chartData);
      setLoading(false);
    };

    if (funnel) {
      fetchFunnelData();
    }
  }, [funnel]);

  const chartData = {
    labels: data.map(item => item.step),
    datasets: [
      {
        label: 'Number of Visitors',
        data: data.map(item => item.users),
        backgroundColor: '#3B82F6',
        borderColor: '#3B82F6',
        borderWidth: 1,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: darkMode ? '#ffffff' : '#000000',
          font: {
            size: 12
          }
        }
      },
      title: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const value = context.parsed.y;
            return `Number of Visitors: ${roundNumberToHumanReadable(value)}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
        },
        ticks: {
          color: darkMode ? '#ffffff' : '#000000',
          callback: function (value: any) {
            return roundNumberToHumanReadable(value);
          }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: darkMode ? '#ffffff' : '#000000'
        }
      }
    }
  };

  return (
    <div className="dark:bg-main-dark dark:text-white">
      <Modal
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
        closeIcon={<CloseIcon />}
        open={true}
        onCancel={onClose}
        footer={null}
        className="dark:bg-main-dark [&_.ant-modal-content]:p-0 [&_.ant-modal-content]:m-0 [&_.ant-modal-content]:bg-white [&_.ant-modal-content]:dark:bg-main-dark w-full [&_.ant-modal-close]:hover:bg-transparent"

        width={1200}
        style={{ top: 20 }}
        title={
          <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900 p-[16px]">
            <div className="flex items-center gap-[8px]">
              <span className="text-[20px] font-bold text-blue-900 dark:text-blue-50">
                {funnel?.name}
              </span>
              <span className="text-gray-500 dark:text-gray-400 text-[12px] font-normal">
                ({funnel?.steps.length} steps)
              </span>
            </div>
          </div>
        }
        bodyStyle={{ padding: 0 }}
      >
        <div className="bg-gray-50 dark:bg-main-dark min-h-[400px] w-full mt-[20px]">
          <Card
            loading={loading}
            className="bg-white dark:bg-main-dark2 text-gray-900 dark:text-white shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-[8px] border border-gray-200 dark:border-gray-700"
            styles={{
              body: {
                backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                color: darkMode ? '#ffffff' : '#000000'
              }
            }}
          >
            <div className="bg-white dark:bg-main-dark2 p-[16px] rounded-[8px] dark:text-white" style={{ height: '400px' }}>
              <Bar data={chartData} options={options} />
            </div>
          </Card>
        </div>
      </Modal>
    </div>
  );
}
