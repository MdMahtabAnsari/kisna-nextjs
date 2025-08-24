import {Recharge} from "@/components/customer/recharge/create-recharge/recharge"



export default function CustomerRecharge() {


  return (
      <div className="space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Card Recharge</h1>
              <p className="text-gray-600">Process card recharges</p>
            </div>
            <Recharge />
          </div>
  )
}
