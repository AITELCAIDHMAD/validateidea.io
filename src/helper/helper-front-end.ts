import Bowser from 'bowser';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInMonths, differenceInSeconds, differenceInYears, format, formatDistanceToNow, subDays } from 'date-fns';
import * as Joi from 'joi';
import { useSearchParams } from 'react-router-dom';

import { endOfDay, endOfMonth, endOfWeek, endOfYear, startOfDay, startOfMonth, startOfWeek, startOfYear, subMinutes, subMonths, subWeeks, subYears } from 'date-fns';
import prettyBytes from 'pretty-bytes';
import prettyMs from 'pretty-ms';
import { TimeName } from '../context/globalContext';
import { removeLocalStorage } from '../context/storageHandler';

import jsBeautify from 'js-beautify';


export const beautifyHTML = (html: string) => {
  return jsBeautify.html(html, {
    indent_size: 2,
    indent_char: ' ',
    max_preserve_newlines: 2,
    preserve_newlines: true,
  });
}


export const getTimeRange = (name: TimeName): { name: TimeName, startDate: string, endDate: string } => {
  switch (name) {
    case 'realtime':
      return { name: 'realtime', startDate: formatDateClickhouse(subMinutes(new Date(), 5)), endDate: formatDateClickhouse(new Date()) };
    case 'today':
      return { name: 'today', startDate: formatDateClickhouse(startOfDay(new Date())), endDate: formatDateClickhouse(endOfDay(new Date())) };
    case 'yesterday':
      return { name: 'yesterday', startDate: formatDateClickhouse(startOfDay(subDays(new Date(), 1))), endDate: formatDateClickhouse(endOfDay(subDays(new Date(), 1))) };
    case '3daysago':
      return { name: '3daysago', startDate: formatDateClickhouse(subDays(new Date(), 3)), endDate: formatDateClickhouse(new Date()) };
    case 'week':
      return { name: 'week', startDate: formatDateClickhouse(startOfWeek(new Date())), endDate: formatDateClickhouse(endOfWeek(new Date())) };
    case 'month':
      return { name: 'month', startDate: formatDateClickhouse(startOfMonth(new Date())), endDate: formatDateClickhouse(endOfMonth(new Date())) };
    case 'year':
      return { name: 'year', startDate: formatDateClickhouse(startOfYear(new Date())), endDate: formatDateClickhouse(endOfYear(new Date())) };
    case 'lastweek':
      return { name: 'lastweek', startDate: formatDateClickhouse(startOfWeek(subWeeks(new Date(), 1))), endDate: formatDateClickhouse(endOfWeek(subWeeks(new Date(), 1))) };
    case 'lastmonth':
      return { name: 'lastmonth', startDate: formatDateClickhouse(startOfMonth(subMonths(new Date(), 1))), endDate: formatDateClickhouse(endOfMonth(subMonths(new Date(), 1))) };
    case 'lastyear':
      return { name: 'lastyear', startDate: formatDateClickhouse(startOfYear(subYears(new Date(), 1))), endDate: formatDateClickhouse(endOfYear(subYears(new Date(), 1))) };
    default:
      return { name: 'today', startDate: formatDateClickhouse(startOfDay(new Date())), endDate: formatDateClickhouse(endOfDay(new Date())) };
  }
}


export const formatDateClickhouse = (date: Date) => {
  return date.toISOString().slice(0, 19).replace('T', ' ');
};


export const getPercentage = (array: any[], key: string): any[] => {
  if (!array || array?.length === 0) {
    return [];
  }
  const total = array.reduce((acc, item) => Number(acc) + Number(item[key]), 0);
  return array.map((item) => {
    const percentage = (Number(item[key]) / Number(total)) * 100;
    return {
      ...item,
      percentage: Number(percentage.toFixed(1))
    }
  }).sort((a, b) => b[key] === a[key] ? b.percentage - a.percentage : b[key] - a[key]);
}


export const parseCustomData = (customData: object) => {

  if (!customData) {
    return {};
  }

  // Clean up null characters from object keys
  const cleaned: Record<string, any> = {};
  for (const [key, value] of Object.entries(customData)) {
    // eslint-disable-next-line no-control-regex
    const cleanKey = key.replace("$br_", '');

    cleaned[cleanKey] = value;
  }

  return cleaned;
}


export const getDateTime = (date?: any) => {
  return new Date(date || new Date().toISOString()).getTime();
}


export const getEmptyPaginationResponse = (params: any) => {
  return {
    data: [],
    pagination: {
      total: 0,
      current: params?.page || 1,
      pageSize: params?.pageSize || 10,
      totalPages: 0
    }
  };
}

export const logoutFromApp = () => {
  removeLocalStorage();
  window.location.href = '/';
}

export const formatFromSeconds = (seconds: number, precision: number = 2) => {
  return prettyMs(seconds * 1000)
}

export const formatFromMs = (ms: number) => {
  return prettyMs(ms)
}


export const getTimeAgo = (date: Date | string) => {
  if (!date) {
    return '-';
  }

  if (typeof date === 'string') {
    date = new Date(date);
  }

  return formatDistanceToNow(date, { addSuffix: true });
};

export const formatByte = (bytes: number) => {
  return prettyBytes(bytes);
}

export const formatSecondsToTime = (seconds: number) => {
  const days = Math.floor(seconds / (24 * 60 * 60));
  const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((seconds % (60 * 60)) / 60);
  return `${days}d ${hours}h ${minutes}m`;
}

export const formatMegaByte = (megaBytes: number) => {
  return prettyBytes((megaBytes || 0) * 1024 * 1024);
}

export const isValidObject = <T>(value: T, joiSchema: Joi.Schema): { isValid: boolean, error: Joi.ValidationError | null } => {
  const { error } = joiSchema.validate(value);
  return {
    isValid: error === undefined,
    error: error || null
  };
}

export const getBrowserDetails = (): { os: string, platformType: string, browser: string } => {
  const parser = Bowser.getParser(window.navigator.userAgent);
  const os = parser.getOS().name as string;            // e.g., "iOS", "Android", "Windows"
  const platformType = parser.getPlatformType() as string; // "mobile", "tablet", "desktop"
  const browser = parser.getBrowser().name as string;

  return {
    os,
    platformType,
    browser
  }
}

// Create a hook to get the click handler
export const useRowClick = () => {
  const [, setSearchParams] = useSearchParams();

  return (name: string, paramKey: string) => {
    // Get existing URL parameters
    const params = new URLSearchParams(window.location.search);

    // Get existing values for this parameter
    const existingValue = params.get(paramKey);

    if (existingValue) {
      // Add new value to existing comma-separated list if not already present
      const values = existingValue.split(',');
      if (!values.includes(name)) {
        values.push(name);
        params.set(paramKey, values.join(','));
      }
    } else {
      // Set first value
      params.set(paramKey, name);
    }

    // Update URL using setSearchParams
    setSearchParams(params);
  };
};



export const formatDate = (date: string) => {

  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

export const formatDateWithTime = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export const scrollToTopMobile = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export const scrollToBottom = () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

export const scrollToMiddle = (cssSelector: string, smooth: boolean = true) => {
  setTimeout(() => {
    const element = document.querySelector(cssSelector);
    if (!element) {
      console.error("element not found", cssSelector);
      return;
    }

    element.scrollIntoView({
      behavior: smooth ? 'smooth' : 'instant',
      block: 'end'
    });
  }, 0);
};


export const scrollTo = (cssSelector: string, smooth: boolean = true) => {
  setTimeout(() => {
    const element = document.querySelector(cssSelector);
    if (!element) {
      console.error("element not found", cssSelector);
      return;
    }
    element.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' });
  }, 100);
};


export const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
}


export const renderTemplate = (template: string, data: any) => {
  return template.replace(/{{\s*(\w+)\s*}}/g, (_, key) => data[key] || '');
}


export const getHTML = async (template: any) => {
  const templateURL = `/email-template/${template?.html}`;
  const response = await fetch(templateURL);
  const html = await response.text();
  return html;
}


export const getMonthYearFromDate = (date: string) => {
  return format(new Date(date), "yyyy-MM");
}


export const formatNumber = (number: number, precision: number = 2): number => {
  return Number(Number(number).toFixed(precision));
}


export const exist = (value: any) => {
  return value !== undefined && value !== 'undefined' && value !== null && value !== 'null';
}

export const isArrayNotEmpty = (value: any) => {
  return Array.isArray(value) && value.length > 0;
}

export const isObjectNotEmpty = (value: any) => {
  return typeof value === 'object' && value !== null && Object.keys(value).length > 0;
}
export const calculateTimeAgo = (date: string) => {
  const now = new Date();
  const pastDate = new Date(date);

  const seconds = differenceInSeconds(now, pastDate);
  if (seconds < 60) {
    return `${seconds}s`;
  }

  const minutes = differenceInMinutes(now, pastDate);
  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = differenceInHours(now, pastDate);
  if (hours < 24) {
    return `${hours}h`;
  }

  const days = differenceInDays(now, pastDate);
  if (days < 30) {
    return `${days}d`;
  }

  const months = differenceInMonths(now, pastDate);
  if (months < 12) {
    return `${months}mo`;
  }

  const years = differenceInYears(now, pastDate);
  return `${years}y`;
}


export const isUndefinedOrNull = (value: any) => {
  return value === undefined || value === null || value === 'undefined' || value === 'null';
}


export const isUnknown = (value: any) => {
  return !exist(value) || isEmpty(value) || value === 'unknown' || value === 'Unknown' || value === 'UNKNOWN';
}

export const isEmpty = (value: any) => {
  return !exist(value) || value === '' || value === ' ' || value === null || value === undefined || value === 'null' || value === 'undefined';
}







