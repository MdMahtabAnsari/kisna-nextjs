"use client";
import { Modal } from "@/components/modal";
import {
  EmailShareButton,
  FacebookShareButton,
  GabShareButton,
  HatenaShareButton,
  InstapaperShareButton,
  LineShareButton,
  LinkedinShareButton,
  LivejournalShareButton,
  MailruShareButton,
  OKShareButton,
  PinterestShareButton,
  PocketShareButton,
  RedditShareButton,
  TelegramShareButton,
  ThreadsShareButton,
  TumblrShareButton,
  TwitterShareButton,
  ViberShareButton,
  VKShareButton,
  WhatsappShareButton,
  WorkplaceShareButton,
} from "react-share";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    shareUrl: string;
}

export const ShareModal = ({ isOpen, onClose, shareUrl }: ShareModalProps) => {
    return (
        <Modal
            title="Share Product"
            description="Share this product on your favorite platform"
            isOpen={isOpen}
            onClose={onClose}
        >
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 p-4">
                <EmailShareButton url={shareUrl}>
                    <Button variant="outline" className="w-full">
                        <Share2 className="mr-2" />
                        Email
                    </Button>
                </EmailShareButton>
                <FacebookShareButton url={shareUrl}>
                    <Button variant="outline" className="w-full">
                        <Share2 className="mr-2" />
                        Facebook
                    </Button>
                </FacebookShareButton>
                <TwitterShareButton url={shareUrl}>
                    <Button variant="outline" className="w-full">
                        <Share2 className="mr-2" />
                        Twitter
                    </Button>
                </TwitterShareButton>
                <WhatsappShareButton url={shareUrl}>
                    <Button variant="outline" className="w-full">
                        <Share2 className="mr-2" />
                        WhatsApp
                    </Button>
                </WhatsappShareButton>
            </div>
        </Modal>
    );
};
