import Badge from "react-bootstrap/Badge";
import Card from "react-bootstrap/Card";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import TooltipComponent from "../TooltipComponent";

interface TokenPortraitProps {
    imgUrl: string;
    name: string;
    entityId: number;
    entityType: "Corporation" | "Alliance";
    hasToken: boolean;
}

function TokenPortrait({ imgUrl: img_url, name, entityId, entityType, hasToken }: TokenPortraitProps) {
    const { t } = useTranslation();

    return (
        <Card as={Link} role="button" to={`${entityType.toLowerCase()}/${entityId}/contacts`} className="m-2 p-2 text-center border-0 shadow position-relative" style={{ width: '12rem' }}>
            {!hasToken &&
                <TooltipComponent id={`token-missing-${entityType}-${entityId}`} text={t("token_missing")}>
                    <Badge bg="warning" text="dark" pill className="position-absolute top-0 start-100 translate-middle">
                        <i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
                        <span className="visually-hidden">{t("token_missing")}</span>
                    </Badge>
                </TooltipComponent>
            }
            <Card.Img variant="top" src={`${img_url}?size=256`} alt={name} className="rounded" />
            <Card.Body>
                <Card.Title>{name}</Card.Title>
            </Card.Body>
        </Card>
    );
}

export default TokenPortrait;
