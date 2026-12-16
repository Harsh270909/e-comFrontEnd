
import React, { useEffect } from 'react'
import DashboardOverView from './DashboardOverView';
import { FaBoxOpen, FaShoppingCart } from 'react-icons/fa';
import { MdAttachMoney } from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';
import { analyticsAction } from '../../../store/actions';
import Spinner from '../../shared/Spinner';
import ErrorPage from '../../shared/ErrorPage';

const Dashboard = () => {


  const dispatch=useDispatch();
  const {isLoading,errorMessage}=useSelector((state)=>state.errors);

  const {analytics:{productCount,totalRevenue,totalOrders}} =useSelector((state)=>state.admin);

  useEffect(()=>{
     dispatch(analyticsAction());
  },[dispatch]);


  if(isLoading){
    return<Spinner/>;
  }

  if(errorMessage){
    return <ErrorPage message={errorMessage}/>
  }

  return (
    <div className="px-4 py-6 md:px-8">
      <div className="flex flex-col md:flex-row lg:justify-between gap-4
                      rounded-2xl border border-slate-200
                      bg-gradient-to-r from-blue-50 via-white to-blue-100
                      p-4 shadow-lg">

        <div className="flex-1 rounded-xl bg-white shadow-sm
                        transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
          <DashboardOverView
            title={"Total Products"}
            amount={productCount}
            Icon={FaBoxOpen}
          />
        </div>

        <div className="flex-1 rounded-xl bg-white shadow-sm
                        transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
          <DashboardOverView
            title={"Total Orders"}
            amount={totalOrders}
            Icon={FaShoppingCart}
          />
        </div>

        <div className="flex-1 rounded-xl bg-white shadow-sm
                        transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
          <DashboardOverView
            title={"Total Revenue"}
            amount={totalRevenue}
            Icon={MdAttachMoney}
            revenue={true}
          />
        </div>

      </div>
    </div>
  )
}

export default Dashboard;
