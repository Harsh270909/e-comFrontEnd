
import React from 'react';
import { formatRevenue } from '../../../utils/formatPrice';

const DashboardOverView = ({ title, amount, Icon, revenue = false }) => {

    const convertedAmount = revenue
        ? Number(amount).toFixed(2)
        : amount;

    return (
        <div className="xl:w-80 w-full rounded-xl bg-white p-5 md:p-6
                        transition-all duration-300 hover:-translate-y-1
                        hover:shadow-lg">

            <div className="flex items-center justify-between gap-3">

                <div>
                    <h3 className="text-sm font-semibold uppercase
                                   tracking-wider text-slate-500">
                        {title}
                    </h3>

                    <h1 className="mt-4 text-3xl font-bold text-slate-800">
                        {revenue ? '$' : ''}
                        {revenue
                            ? formatRevenue(convertedAmount)
                            : convertedAmount}
                    </h1>
                </div>

                {Icon && (
                    <div className="rounded-xl bg-blue-100 p-4
                                    text-3xl text-blue-600
                                    transition-transform duration-300
                                    hover:scale-110">
                        <Icon />
                    </div>
                )}

            </div>

            <div className="mt-5 border-t border-slate-100 pt-3">
                <p className="text-xs text-slate-400">
                    Store performance overview
                </p>
            </div>

        </div>
    );
};

export default DashboardOverView;
