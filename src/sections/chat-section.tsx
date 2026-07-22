import { DownloadIcon, FileTextIcon, UserPlusIcon } from "lucide-react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";

type ChatEntry =
  | {
      kind: "marker";
      id: string;
      label: string;
      variant: "separator" | "default";
      withIcon?: boolean;
    }
  | {
      kind: "message";
      id: string;
      align: "start" | "end";
      sender: string;
      initials: string;
      time: string;
      text: string;
      attachment?: { title: string; description: string };
    };

const CHAT_ENTRIES: ChatEntry[] = [
  { kind: "marker", id: "divider-today", label: "今日", variant: "separator" },
  {
    kind: "message",
    id: "message-1",
    align: "start",
    sender: "田中 (サポート)",
    initials: "田",
    time: "10:02",
    text: "お問い合わせいただいた注文番号を確認しました。少々お待ちください。",
  },
  {
    kind: "message",
    id: "message-2",
    align: "end",
    sender: "あなた",
    initials: "あ",
    time: "10:03",
    text: "ありがとうございます。配送状況が分かる資料を添付します。",
    attachment: { title: "配送状況.pdf", description: "PDF · 1.2 MB" },
  },
  {
    kind: "marker",
    id: "divider-joined",
    label: "鈴木 (配送担当) が会話に参加しました",
    variant: "default",
    withIcon: true,
  },
  {
    kind: "message",
    id: "message-3",
    align: "start",
    sender: "鈴木 (配送担当)",
    initials: "鈴",
    time: "10:06",
    text: "資料を確認しました。明日中に発送手配いたします。",
  },
];

export default function ChatSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Chat</CardTitle>
        <CardDescription>
          問い合わせ対応を想定したミニチャット UI
        </CardDescription>
      </CardHeader>
      <CardContent>
        <MessageScrollerProvider autoScroll>
          <MessageScroller className="h-80 rounded-lg border">
            <MessageScrollerViewport>
              <MessageScrollerContent className="p-4">
                {CHAT_ENTRIES.map((entry) =>
                  entry.kind === "marker" ? (
                    <MessageScrollerItem key={entry.id} messageId={entry.id}>
                      <Marker variant={entry.variant}>
                        {entry.withIcon && (
                          <MarkerIcon>
                            <UserPlusIcon />
                          </MarkerIcon>
                        )}
                        <MarkerContent>{entry.label}</MarkerContent>
                      </Marker>
                    </MessageScrollerItem>
                  ) : (
                    <MessageScrollerItem
                      key={entry.id}
                      messageId={entry.id}
                      scrollAnchor={entry.align === "end"}
                    >
                      <Message align={entry.align}>
                        <MessageAvatar>
                          <Avatar>
                            <AvatarFallback>{entry.initials}</AvatarFallback>
                          </Avatar>
                        </MessageAvatar>
                        <MessageContent>
                          <MessageHeader>{entry.sender}</MessageHeader>
                          <Bubble
                            align={entry.align}
                            variant={
                              entry.align === "end" ? "default" : "secondary"
                            }
                          >
                            <BubbleContent>{entry.text}</BubbleContent>
                          </Bubble>
                          {entry.attachment && (
                            <Attachment size="sm">
                              <AttachmentMedia variant="icon">
                                <FileTextIcon />
                              </AttachmentMedia>
                              <AttachmentContent>
                                <AttachmentTitle>
                                  {entry.attachment.title}
                                </AttachmentTitle>
                                <AttachmentDescription>
                                  {entry.attachment.description}
                                </AttachmentDescription>
                              </AttachmentContent>
                              <AttachmentActions>
                                <AttachmentAction>
                                  <DownloadIcon />
                                </AttachmentAction>
                              </AttachmentActions>
                            </Attachment>
                          )}
                          <MessageFooter>{entry.time}</MessageFooter>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ),
                )}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
    </Card>
  );
}
