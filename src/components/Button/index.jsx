import PropTypes from "prop-types";
import clsx from "clsx";

import style from "./button.module.scss";

function Button({
    children,
    primary = false,
    rounded = false,
    href = false,
    size = "normal",
    disabled = false,
    className,
    ...props
}) {
    const Components = href ? "a" : "button";
    return <Components {...props} {...(href ? {href} : {})}
    className={clsx(
        style[size],
        style.btn,className,
        {
        [style.primary]: primary,
        [style.rounded]: rounded,
        [style.disabled]: disabled,
    })}>
        {children}
    </Components>
}

Button.propTypes = {
    children: PropTypes.string.isRequired,
    className: PropTypes.string,
    primary: PropTypes.bool,
    disabled: PropTypes.bool,
    rounded: PropTypes.bool,
    href: PropTypes.string,
    size: PropTypes.string,
}

export default Button;