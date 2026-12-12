import type { ReactElement } from "react";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";

interface TooltipComponentProps {
    id: string;
    text: string;
    children: ReactElement;
}

export default function TooltipComponent({ id, children, text }: TooltipComponentProps) {
    return (
        <OverlayTrigger overlay={<Tooltip id={id}>{text}</Tooltip>}>
            {children}
        </OverlayTrigger>
    );
}
