import { UserOutlined } from '@ant-design/icons';
import { Statistic } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useGlobal } from '../context/globalContext';
import { fetchServer2 } from '../fetchServer';
export default function ActiveVisitor() {
  const [visitorCount, setVisitorCount] = useState(0);

  const selectedDomain = useGlobal(state => state.selectedDomain);



  const fetchLiveCounter = useCallback(async () => {
    if (!selectedDomain) return;


    setVisitorCount(0);
    const response = await fetchServer2('/api/analytic2/getOnlineUsers')


    if (response.error) {
      return;
    }
    setVisitorCount(response);

  }, [selectedDomain])





  // first time
  useEffect(() => {

    if (!selectedDomain) {
      return;
    }

    const interval = setInterval(() => {
      fetchLiveCounter();
    }, 5_000);// 5 seconds
    return () => clearInterval(interval);


  }, [fetchLiveCounter, selectedDomain])

  return (
    <Statistic
      data-tooltip-id="global"
      data-tooltip-content="Updated every 5 seconds"
      value={visitorCount >= 0 ? visitorCount : 0}
      prefix={<UserOutlined />}
      valueStyle={{ color: 'rgb(34, 197, 94)', fontSize: '24px' }}
      className="inline-block px-4 py-2 bg-white dark:bg-main-dark2 shadow-sm rounded"
    />
  );
}
