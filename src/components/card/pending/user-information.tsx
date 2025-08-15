'use client';
import { CardPendingSchema } from "@/lib/schema/api-response/card";
import { Button } from "@/components/ui/button";
import { usePendingCardStore } from "@/stores/pendind-card-modal";
import { XCircle, CheckCircle } from 'lucide-react'
import { CardImage } from "@/components/card/card-image";


interface UserInformationProps {
    card: CardPendingSchema;
    onApprove: (cardId: string) => void;
    onReject: (cardId: string) => void;
}

export function UserInformation({ card, onApprove, onReject }: UserInformationProps) {
    const onClose = usePendingCardStore((state) => state.onClose);
    const handleApproveCard = (cardId: string) => {
        onApprove(cardId);
        onClose();
    };

    const handleRejectCard = (cardId: string) => {
        onReject(cardId);
        onClose();
    };

    // Get documents by type for easy access
    const getUserPhoto = () => card.user.documents?.find(doc => doc.type === 'PHOTO');
    const getAadhaarFront = () => card.user.documents?.find(doc => doc.type === 'AADHAAR_FRONT');
    const getAadhaarBack = () => card.user.documents?.find(doc => doc.type === 'AADHAAR_BACK');

    return (
        <div className="space-y-6">
            {/* User Information */}
            <div>
                <h3 className="text-lg font-semibold mb-3">Customer Information</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm text-gray-600">Name</label>
                        <p className="font-medium">{card.user.name}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">User ID</label>
                        <p className="font-medium">{card.user.userId}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Email</label>
                        <p className="font-medium">{card.user.email}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Phone</label>
                        <p className="font-medium">{card.user.phone}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Aadhaar Number</label>
                        <p className="font-medium">{card.user.aadhaarNumber}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Card Number</label>
                        <p className="font-medium">{card.cardNumber}</p>
                    </div>
                </div>
            </div>

            {/* Document Verification */}
            <div>
                <h3 className="text-lg font-semibold mb-3">Documents</h3>
                <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                        <label className="text-sm text-gray-600 block mb-2">User Photo</label>
                        <div className="w-24 h-24 bg-gray-200 rounded-lg mx-auto flex items-center justify-center overflow-hidden">
                            {getUserPhoto()?.url ? (
                                <CardImage
                                    src={getUserPhoto()?.url || ''}
                                    alt="User Photo"
                                    width={96}
                                    height={96}
                                />
                            ) : (
                                <span className="text-xs text-gray-500">No Photo</span>
                            )}
                        </div>
                    </div>
                    <div className="text-center">
                        <label className="text-sm text-gray-600 block mb-2">Aadhaar Front</label>
                        <div className="w-24 h-24 bg-gray-200 rounded-lg mx-auto flex items-center justify-center overflow-hidden">
                            {getAadhaarFront()?.url ? (
                                <CardImage
                                    src={getAadhaarFront()?.url || ''}
                                    alt="Aadhaar Front"
                                    width={96}
                                    height={96}
                                />
                            ) : (
                                <span className="text-xs text-gray-500">No Front</span>
                            )}
                        </div>
                    </div>
                    <div className="text-center">
                        <label className="text-sm text-gray-600 block mb-2">Aadhaar Back</label>
                        <div className="w-24 h-24 bg-gray-200 rounded-lg mx-auto flex items-center justify-center overflow-hidden">
                            {getAadhaarBack()?.url ? (
                                <CardImage
                                    src={getAadhaarBack()?.url || ''}
                                    alt="Aadhaar Back"
                                    width={96}
                                    height={96}
                                />
                            ) : (
                                <span className="text-xs text-gray-500">No Back</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 pt-4 border-t">
                <Button
                    variant="destructive"
                    onClick={() => handleRejectCard(card.id)}
                >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject Application
                </Button>
                <Button
                    onClick={() => handleApproveCard(card.id)}
                    className="bg-green-500 hover:bg-green-600"
                >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve & Activate Card
                </Button>
            </div>
        </div>
    );
}