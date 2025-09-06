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
    bordered = false,
    loading = false,
    btn = false,
    className,
    ...props
}) {
    const Components = href ? "a" : "button";
    return <Components {...props} {...(href ? {href} : {})}
    className={clsx(
        style[size]
        ,className,
        {
        [style.primary]: primary,
        [style.rounded]: rounded,
        [style.disabled]: disabled,
        [style.bordered]: bordered,
        [style.btn]: btn,
        [style.loading]: loading,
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
    bordered: PropTypes.bool,
    loading: PropTypes.bool,
    href: PropTypes.string,
    size: PropTypes.string,
}

export default Button;